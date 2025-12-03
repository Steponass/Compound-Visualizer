<script>
  import { getShareableURL } from '@utils/urlState.js';
  
  /** @type {boolean} */
  let copied = false;
  
  /** @type {number | null} */
  let copyTimeout = null;
  
  /**
   * Copy current URL to clipboard
   */
  async function handleCopyLink() {
    try {
      const url = getShareableURL();
      await navigator.clipboard.writeText(url);
      
      copied = true;
      
      // Reset copied state after 2 seconds
      if (copyTimeout) clearTimeout(copyTimeout);
      copyTimeout = setTimeout(() => {
        copied = false;
      }, 2000);
    } catch (err) {
      console.error('Failed to copy URL:', err);
      // Fallback: Show URL in prompt for manual copy
      const url = getShareableURL();
      prompt('Copy this link:', url);
    }
  }
</script>

<div class="share-link">
  <button 
    class="share-button"
    on:click={handleCopyLink}
    class:copied
  >
    {#if copied}
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 256 256">
        <path fill="currentColor" d="M229.66 77.66l-128 128a8 8 0 0 1-11.32 0l-56-56a8 8 0 0 1 11.32-11.32L96 188.69L218.34 66.34a8 8 0 0 1 11.32 11.32"/>
      </svg>
      Link Copied!
    {:else}
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 256 256">
        <path fill="currentColor" d="M137.54 186.36a8 8 0 0 1 0 11.31l-9.94 10a56 56 0 0 1-79.22-79.27l24.12-24.12a56 56 0 0 1 79.19 0a8 8 0 1 1-11.31 11.32a40 40 0 0 0-56.57 0L59.7 139.72a40 40 0 0 0 56.58 56.58l9.94-9.94a8 8 0 0 1 11.32 0m70.08-138a56.08 56.08 0 0 0-79.22 0l-9.94 10a8 8 0 0 0 11.32 11.31l9.94-9.94a40 40 0 0 1 56.58 56.58l-24.12 24.12a40 40 0 0 1-56.57 0a8 8 0 0 0-11.31 11.32a56 56 0 0 0 79.19 0l24.12-24.12a56.08 56.08 0 0 0 .01-79.27"/>
      </svg>
      Share Link
    {/if}
  </button>
  <p class="share-description">
    Copy this link to share your calculation
  </p>
</div>

<style>
  .share-link {
    margin-top: 2rem;
    padding: 1.5rem;
    background: #f7fafc;
    border-radius: 8px;
    text-align: center;
  }
  
  .share-button {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.75rem 1.5rem;
    font-size: 1rem;
    font-weight: 500;
    color: #2c5282;
    background: #fff;
    border: 2px solid #2c5282;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.2s ease;
  }
  
  .share-button:hover {
    background: #2c5282;
    color: #fff;
  }
  
  .share-button.copied {
    background: #48bb78;
    border-color: #48bb78;
    color: #fff;
  }
  
  .share-button svg {
    width: 20px;
    height: 20px;
  }
  
</style>