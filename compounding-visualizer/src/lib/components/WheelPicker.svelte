<script>
  import { onMount, onDestroy, tick } from 'svelte';
  import InfoPopover from '@components/InfoPopover.svelte';

  /**
   * @typedef {import('@utils/wheelHelpers.js').WheelItem} WheelItem
   */

  /** @type {WheelItem[]} */
  export let items = [];

  /** @type {number} */
  export let value;

  /** @type {string} */
  export let label = '';

  /** @type {string} */
  export let helpText = '';

  /** @type {(newValue: number) => void} */
  export let onChange = () => {};
  
  /** @type {HTMLDivElement | undefined} */
  let scrollContainer;
  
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

  // Track if component is mounted
  let isMounted = false;

  // Generate unique ID for popover
  const popoverId = `popover-${label.replace(/\s+/g, '-').toLowerCase()}-${Math.random().toString(36).substring(2, 9)}`;

  // Reactive statement: update currentIndex and scroll when value or items change
  $: {
    // Use tolerance for floating point comparison
    const targetIndex = items.findIndex(item => Math.abs(item.value - value) < 0.0001);
    if (targetIndex !== -1) {
      // Always update currentIndex
      const shouldScroll = targetIndex !== currentIndex;
      currentIndex = targetIndex;

      // Scroll if mounted and index changed
      if (isMounted && scrollContainer && shouldScroll) {
        scrollToIndex(targetIndex, false);
      }
    }
  }

  onMount(async () => {
    if (!scrollContainer) return;

    await tick();

    // Scroll to initial value (use tolerance for floating point comparison)
    const initialIndex = items.findIndex(item => Math.abs(item.value - value) < 0.0001);
    if (initialIndex !== -1) {
      currentIndex = initialIndex;
      scrollToIndex(initialIndex, false);
    }

    // Mark as mounted after initial scroll
    isMounted = true;

    // Add scroll listener - this is the main way values are detected
    scrollContainer.addEventListener('scroll', handleScroll, { passive: true });
  });
  
  onDestroy(() => {
    if (scrollContainer) {
      scrollContainer.removeEventListener('scroll', handleScroll);
    }
    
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
    
    // After scrolling, detect the centered item to update value
    // Use a longer timeout for smooth scroll, shorter for instant
    const delay = smooth ? 400 : 50;
    setTimeout(() => {
      detectCenteredItem();
    }, delay);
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
    <!-- svelte-ignore a11y_label_has_associated_control -->
    <label class="wheel-label">
      {label}
      {#if helpText}
        <button
          class="info-icon"
          popovertarget={popoverId}
          aria-label="More information about {label}"
          type="button"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 256 256">
            <path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm16-40a8,8,0,0,1-8,8,16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40A8,8,0,0,1,144,176ZM112,84a12,12,0,1,1,12,12A12,12,0,0,1,112,84Z"></path>
          </svg>
        </button>
      {/if}
    </label>
  
  <div
    class="wheel-container"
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
      <svg viewBox="0 0 128 128"><path d="M83 24 42 64l41 40"/></svg>
    </button>

    <div class="scroll-hint left" aria-hidden="true">
      <svg viewBox="0 0 128 128">
        <title>chevron-left-double</title>
        <path d="M69 24 28 64l41 40m31-80L59 64l41 40"/>
      </svg>
    </div>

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

    <div class="scroll-hint right" aria-hidden="true">
      <svg viewBox="0 0 128 128">
        <title>chevron-right-double</title>
        <path d="M59 24l41 40-41 40M28 24 69 64 28 104"/>
      </svg>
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
      <svg viewBox="0 0 128 128"><path d="m45 24 41 40-41 40"/></svg>
    </button>
  </div>
</div>

{#if helpText}
  <InfoPopover
    id={popoverId}
    content={helpText}
  />
{/if}

<style>
  .wheel-wrapper {
    margin-block: var(--space-12-16px);
    margin-inline: auto;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: var(--space-12-16px);
    container: inline-size;
  }
  
  .wheel-label {
    min-width: 13ch;
    display: flex;
    align-items: center;
    gap: var(--space-4px);
    font-size: var(--fontsize-h6);
  }

  .wheel-container {
    position: relative;
    display: flex;
    /* padding-block: var(--space-8px); */
    background: var(--clr-bg-raised);
    border: 2px solid var(--clr-stroke-weak);
    border-radius: var(--radius-8px);
    touch-action: pan-x;
    user-select: none;
    /* width: min(256px, 80vw); */
    max-width: 230px;
    @container (max-width: 400px) {
      max-width: 200px;
    }
  }
  


  .info-icon {
    background: none;
    border: none;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--clr-txt-strong);
    opacity: 0.7;
    transition: opacity 0.2s ease, transform 0.2s ease;
  }

  .info-icon:hover {
    opacity: 1;
    transform: scale(1.1);
  }


  .wheel-scroll {
    flex: 1;
    display: flex;
    overflow-x: auto;
    overflow-y: hidden;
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
    min-height: 48px;
    flex-shrink: 0;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: "Asap", "Adjusted Arial Fallback", sans-serif;
    font-weight: 500;
    font-size: var(--fontsize-h6);
    color: var(--clr-txt-strong);
    scroll-snap-align: center;
    transition: all 0.2s ease;
    pointer-events: none;
  }
  
  .arrow-button {
    width: 40px;
    height: 48px;
    border: none;
    background-color: var(--clr-bg-overlay);
  }
  
  .left {
    border-radius: var(--radius-8px) 0 0 var(--radius-8px);
  }
  .right {
    border-radius: 0 var(--radius-8px) var(--radius-8px) 0;
  }

    .arrow-button svg {
      fill: var(--clr-primary);
    }

    .scroll-hint {
      display: none;
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      width: 32px;
      height: 32px;
      pointer-events: none;
      z-index: 1;
      opacity: 0.8;
    }

    .scroll-hint.left {
      left: 4px;
    }

    .scroll-hint.right {
      right: 4px;
    }

    .scroll-hint svg {
      width: 100%;
      height: 100%;
      stroke: var(--clr-primary);
      stroke-width: 4;
      stroke-linecap: round;
      stroke-linejoin: round;
      fill: none;
    }

    @media (pointer: coarse) {
      button {
        display: none;
      }

      .scroll-hint {
        display: block;
      }
    }
</style>