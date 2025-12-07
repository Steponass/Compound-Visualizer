<script>
  import ThemeToggle from "@components/ThemeToggle.svelte";

</script>
<header>
    <h1>Compound Growth Calculator</h1>
  <ThemeToggle/>
</header>

<style>
  header {
    padding-block: var(--space-8px);
    padding-inline: var(--space-4-8px);
    display: flex;
    justify-content: space-between;
    align-items: center;
    box-shadow: var(--shadow-elevation-1);

  }
    h1 {
    font-size: var(--fontsize-h6);
    text-align: center;
  }
</style>