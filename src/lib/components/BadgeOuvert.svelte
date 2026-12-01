<script>
  import { restaurant } from '#lib/data/restaurant.js';
  import { estOuvert } from '#lib/utils/horaires.js';

  let ouvert = $state(/** @type {boolean | null} */ (null));
 $effect(() => {
  const maj = () => (ouvert = estOuvert(restaurant.horaires));
  maj();
  const id = setInterval(maj, 60000);
  return () => clearInterval(id); // nettoyage quand le composant disparaît
});
</script>

{#if ouvert !== null}
  <span class="rounded-full px-3 py-1 text-sm font-medium {ouvert ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}">
    {ouvert ? 'Ouvert maintenant' : 'Fermé pour le moment'}
  </span>
{/if}