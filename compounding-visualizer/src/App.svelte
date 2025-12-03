<script>
  import { onMount } from "svelte";
  import { initializeFromURL } from "@stores/calculator.js";
  import { deserializeState, isValidState } from "@utils/urlState.js";
  import Results from "@components/Results.svelte";
  import Inputs from "@components/Inputs.svelte";
  import FaqAccordion from "@components/FaqAccordion.svelte";
  import Footer from "@components/Footer.svelte";

  // URL State management
  onMount(() => {
    // Read URL parameters
    const searchParams = new URLSearchParams(window.location.search);
    const urlState = deserializeState(searchParams);

    if (urlState) {
      // Validate URL state
      if (isValidState(urlState)) {
        // Valid state - initialize from URL
        initializeFromURL(urlState);
      } else {
        // Invalid state - redirect to default
        console.warn("Invalid URL parameters detected. Using defaults.");
        window.history.replaceState({}, "", window.location.pathname);
        initializeFromURL(null);
      }
    } else {
      // No URL params - use defaults
      initializeFromURL(null);
    }
  });
</script>

<main>
  <h1>Compound Interest Calculator</h1>

  <Results />

  <Inputs />

  <FaqAccordion />
</main>

<Footer />

<style>
  main {
    width: min(1024px, 100%);
    margin-inline: auto;
    padding-inline: var(--space-8px);
    padding-block: var(--space-16px);
    font-family: "Asap", "Adjusted Arial Fallback", sans-serif;
  }

  h1 {
    font-size: var(--fontsize-h3);
    text-align: center;
  }
</style>
