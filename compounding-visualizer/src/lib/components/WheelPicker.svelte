<script>
  import { onMount, onDestroy, tick } from 'svelte';
  
  /**
   * @typedef {import('@utils/wheelHelpers.js').WheelItem} WheelItem
   */
  
  /** @type {WheelItem[]} */
  export let items = [];
  
  /** @type {number} */
  export let value;
  
  /** @type {string} */
  export let label = '';
  
  /** @type {(newValue: number) => void} */
  export let onChange = () => {};
  
  /** @type {HTMLDivElement | undefined} */
  let scrollContainer;
  
  /** @type {boolean} */
  let isExpanded = false;
  
  /** @type {number | null} */
  let expandTimeout = null;
  
  /** @type {number | null} */
  let scrollTimeout = null;
  
  /** @type {number | null} */
  let arrowInterval = null;
  
  /** @type {number} */
  let arrowSpeed = 300;
  
  /** @type {number} */
  let arrowHoldTime = 0;
  
  /** @type {number} */
  let currentIndex = 0;
  
  // Find initial index based on value
  $: currentIndex = items.findIndex(item => item.value === value);
  
  onMount(async () => {
    if (!scrollContainer) return;
    
    await tick();
    
    // Scroll to initial value
    scrollToIndex(currentIndex, false);
    
    // Add scroll listener - this is the main way values are detected
    scrollContainer.addEventListener('scroll', handleScroll, { passive: true });
  });
  
  onDestroy(() => {
    if (scrollContainer) {
      scrollContainer.removeEventListener('scroll', handleScroll);
    }
    
    if (expandTimeout) clearTimeout(expandTimeout);
    if (scrollTimeout) clearTimeout(scrollTimeout);
    if (arrowInterval) clearInterval(arrowInterval);
  });
  
  /**
   * Handle scroll event - detect centered item and update value
   */
  function handleScroll() {
    if (!scrollContainer) return;
    
    // Clear previous timeout
    if (scrollTimeout) clearTimeout(scrollTimeout);
    
    // Debounce the value update - wait until scroll has settled
    scrollTimeout = setTimeout(() => {
      detectCenteredItem();
    }, 150);
  }
  
  /**
   * Detect and update the centered item using scroll position
   */
  function detectCenteredItem() {
    if (!scrollContainer) return;
    
    const firstItem = scrollContainer.querySelector('.wheel-item');
    if (!firstItem) return;
    
    const itemElement = /** @type {HTMLElement} */ (firstItem);
    const itemWidth = itemElement.offsetWidth;
    const scrollLeft = scrollContainer.scrollLeft;
    const detectedIndex = Math.round(scrollLeft / itemWidth);
    
    // Clamp to valid range
    const validIndex = Math.max(0, Math.min(items.length - 1, detectedIndex));
    
    // Update current index
    currentIndex = validIndex;
    
    // Update the value
    const newValue = items[validIndex].value;
    if (newValue !== value) {
      onChange(newValue);
    }
  }
  
  /**
   * Snap to nearest item
   */
  function snapToNearest() {
    if (!scrollContainer) return;
    
    const firstItem = scrollContainer.querySelector('.wheel-item');
    if (!firstItem) return;
    
    const itemElement = /** @type {HTMLElement} */ (firstItem);
    const itemWidth = itemElement.offsetWidth;
    const scrollLeft = scrollContainer.scrollLeft;
    const nearestIndex = Math.round(scrollLeft / itemWidth);
    
    scrollToIndex(nearestIndex, true);
  }
  
  /**
   * Scroll to specific index
   * @param {number} index
   * @param {boolean} smooth
   */
  async function scrollToIndex(index, smooth = true) {
    if (!scrollContainer) return;
    if (index < 0 || index >= items.length) return;
    
    await tick();
    
    const firstItem = scrollContainer.querySelector('.wheel-item');
    if (!firstItem) return;
    
    const itemElement = /** @type {HTMLElement} */ (firstItem);
    const itemWidth = itemElement.offsetWidth;
    const scrollLeft = index * itemWidth;
    
    scrollContainer.scrollTo({
      left: scrollLeft,
      behavior: smooth ? 'smooth' : 'auto'
    });
  }
  
  /**
   * Handle expand on hover/touch
   */
  function handleExpand() {
    if (expandTimeout) clearTimeout(expandTimeout);
    isExpanded = true;
  }
  
  /**
   * Handle collapse when leaving
   */
  function handleCollapse() {
    expandTimeout = setTimeout(() => {
      isExpanded = false;
    }, 200);
  }
  
  /**
   * Handle arrow button click
   * @param {number} direction
   */
  function handleArrowClick(direction) {
    const newIndex = currentIndex + direction;
    if (newIndex >= 0 && newIndex < items.length) {
      scrollToIndex(newIndex, true);
    }
  }
  
  /**
   * Handle arrow button hold with acceleration
   * @param {number} direction
   */
  function handleArrowHold(direction) {
    arrowSpeed = 300;
    arrowHoldTime = 0;
    
    // Initial click
    handleArrowClick(direction);
    
    // Set up interval for continuous scrolling
    arrowInterval = setInterval(() => {
      arrowHoldTime += arrowSpeed;
      
      // Calculate steps to skip based on hold time
      let stepsToSkip = 1;
      
      if (arrowHoldTime > 2000) {
        stepsToSkip = 5; // Skip 5 steps after 2 seconds
        arrowSpeed = 50;
      } else if (arrowHoldTime > 1000) {
        stepsToSkip = 3; // Skip 3 steps after 1 second
        arrowSpeed = 100;
      }
      
      // Move multiple steps
      const newIndex = currentIndex + (direction * stepsToSkip);
      const clampedIndex = Math.max(0, Math.min(items.length - 1, newIndex));
      scrollToIndex(clampedIndex, true);
    }, arrowSpeed);
  }
  
  /**
   * Handle arrow button release
   */
  function handleArrowRelease() {
    if (arrowInterval) {
      clearInterval(arrowInterval);
      arrowInterval = null;
    }
    arrowSpeed = 300;
    arrowHoldTime = 0;
  }
  
  /**
   * Handle keyboard navigation
   * @param {KeyboardEvent} e
   */
  function handleKeydown(e) {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handleArrowClick(-1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleArrowClick(1);
    }
  }
</script>

<div class="wheel-wrapper">
  {#if label}
    <!-- svelte-ignore a11y_label_has_associated_control -->
    <label class="wheel-label">{label}</label>
  {/if}
  
  <div 
    class="wheel-container"
    class:expanded={isExpanded}
    on:mouseenter={handleExpand}
    on:mouseleave={handleCollapse}
    on:keydown={handleKeydown}
    tabindex="0"
    role="listbox"
    aria-label={label}
  >
    <button
      class="arrow-button left"
      on:click={() => handleArrowClick(-1)}
      on:mousedown={() => handleArrowHold(-1)}
      on:mouseup={handleArrowRelease}
      on:mouseleave={handleArrowRelease}
      on:touchstart|preventDefault={() => handleArrowHold(-1)}
      on:touchend|preventDefault={handleArrowRelease}
      disabled={currentIndex === 0}
      aria-label="Decrease value"
      type="button"
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 256 256">
        <path fill="currentColor" d="M165.66 202.34a8 8 0 0 1-11.32 11.32l-80-80a8 8 0 0 1 0-11.32l80-80a8 8 0 0 1 11.32 11.32L91.31 128Z"/>
      </svg>
    </button>
    
    <div 
      class="wheel-scroll" 
      bind:this={scrollContainer}
    >
      {#each items as item, index (item.value)}
        <div 
          class="wheel-item"
          class:selected={index === currentIndex}
          class:adjacent={Math.abs(index - currentIndex) === 1}
          data-index={index}
          role="option"
          aria-selected={index === currentIndex}
        >
          {item.label}
        </div>
      {/each}
    </div>
    
    <button
      class="arrow-button right"
      on:click={() => handleArrowClick(1)}
      on:mousedown={() => handleArrowHold(1)}
      on:mouseup={handleArrowRelease}
      on:mouseleave={handleArrowRelease}
      on:touchstart|preventDefault={() => handleArrowHold(1)}
      on:touchend|preventDefault={handleArrowRelease}
      disabled={currentIndex === items.length - 1}
      aria-label="Increase value"
      type="button"
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 256 256">
        <path fill="currentColor" d="M181.66 133.66l-80 80a8 8 0 0 1-11.32-11.32L164.69 128L90.34 53.66a8 8 0 0 1 11.32-11.32l80 80a8 8 0 0 1 0 11.32Z"/>
      </svg>
    </button>
  </div>
</div>

<style>
  .wheel-wrapper {
    margin-bottom: 1.5rem;
  }
  
  .wheel-label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: 500;
    font-size: 0.95rem;
    color: #2d3748;
  }
  
  .wheel-container {
    position: relative;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.75rem;
    background: #fff;
    border: 2px solid #e2e8f0;
    border-radius: 8px;
    transition: all 0.2s ease;
    touch-action: pan-x; /* Only allow horizontal panning */
  }
  
  .wheel-scroll {
    flex: 1;
    display: flex;
    overflow-x: auto;
    overflow-y: hidden; /* Prevent vertical scroll */
    scroll-snap-type: x mandatory;
    scroll-behavior: smooth;
    scrollbar-width: none;
    -ms-overflow-style: none;
    gap: 0;
    position: relative;
    touch-action: pan-x; /* Only allow horizontal panning */
  }
  
  .wheel-scroll::-webkit-scrollbar {
    display: none;
  }
  
  .wheel-item {
    flex-shrink: 0;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 1rem;
    font-size: 1.1rem;
    font-weight: 600;
    color: #4a5568;
    scroll-snap-align: center;
    transition: all 0.2s ease;
    opacity: 0;
    transform: scale(0.9);
    pointer-events: none;
  }
  
  .wheel-item.selected {
    opacity: 1;
    transform: scale(1.2);
    color: #2c5282;
    pointer-events: auto;
  }
  
  .wheel-container.expanded .wheel-item.adjacent {
    opacity: 0.4;
    transform: scale(1);
    pointer-events: auto;
  }
  
  .arrow-button {
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    padding: 0;
    background: #f7fafc;
    border: 1px solid #e2e8f0;
    border-radius: 6px;
    color: #4a5568;
    cursor: pointer;
    transition: all 0.15s ease;
    user-select: none;
    -webkit-tap-highlight-color: transparent;
  }
  
  .arrow-button:hover:not(:disabled) {
    background: #edf2f7;
    border-color: #cbd5e0;
    color: #2d3748;
  }
  
  .arrow-button:active:not(:disabled) {
    background: #e2e8f0;
    transform: scale(0.95);
  }
  
  .arrow-button:disabled {
    opacity: 0.3;
    cursor: not-allowed;
  }
  
</style>