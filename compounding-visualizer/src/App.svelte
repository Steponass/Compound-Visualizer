<script>
  import { onMount } from "svelte";
  import { initializeFromURL } from "@stores/calculator.js";
  import { deserializeState, isValidState } from "@utils/urlState.js";
  import Results from "@components/Results.svelte";
  import Inputs from "@components/Inputs.svelte";
  import FaqAccordion from "@components/FaqAccordion.svelte";
  import Footer from "@components/Footer.svelte";
  import Header from "@lib/components/Header.svelte";
  import ThemeProvider from "@providers/ThemeProvider.svelte";
  import SplashScreen from "./lib/components/SplashScreen.svelte";

  const VISITED_KEY = 'has-visited-before';
  let showSplash = false;

  function handleCloseSplash() {
    showSplash = false;
    localStorage.setItem(VISITED_KEY, 'true');
  }

  // URL State management
  onMount(() => {
    // Check if user has visited before
    const hasVisitedBefore = localStorage.getItem(VISITED_KEY);
    showSplash = !hasVisitedBefore;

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
        console.warn("Invalid URL parameters detected. Using defaults insteaaaaad.");
        window.history.replaceState({}, "", window.location.pathname);
        initializeFromURL(null);
      }
    } else {
      // No URL params - use defaults
      initializeFromURL(null);
    }
  });
</script>

<ThemeProvider />

{#if showSplash}
  <SplashScreen onClose={handleCloseSplash} />
{/if}

<Header/>

<main>
  <section class="results-and-inputs">
    <Results />

    <Inputs />
  </section>
  <FaqAccordion />
</main>

<Footer />

<style>
  main {
    width: min(1048px, 100%);
    min-height: 90vh;
    margin-inline: auto;
    /* padding-inline: var(--space-32-48px); */
    /* @media (max-width: 768px) {
      padding-inline: clamp(0px, -119.5294px + 34.3137vw, 144px);
    } */
    @media (468px < width < 768px) {
      padding-inline: min(12%, 128px);
    }
    padding-block: var(--space-16px);
    container-type: inline-size;
    /* scrollbar-gutter: stable; */
  }

  .results-and-inputs {
    display: flex;
    justify-content: space-between;
    @container (max-width: 768px) {
      flex-direction: column;
      gap: var(--space-24-32px);
      :global(.section-results) {
        position: sticky;
        top: 0;
        z-index: 10;
      }
    }

  }
</style>
