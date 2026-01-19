<script>
  import ThemeToggle from "@components/ThemeToggle.svelte";

</script>
<header>
    <h1>Compound Interest Calculator</h1>
  <ThemeToggle/>
</header>

<style>
  header {
    width: 100%;
    padding-block: var(--space-8px);
    padding-inline: var(--space-12px);
    display: flex;
    justify-content: space-between;
    align-items: center;
    background-color: var(--clr-bg-raised);
    box-shadow: var(--shadow-elevation-2);

  }
  
  h1 {
    font-size: var(--fontsize-h6);
  }
</style>