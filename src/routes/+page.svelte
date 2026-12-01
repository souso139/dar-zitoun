<script>
  import { restaurant } from '#lib/data/restaurant.js';
  import BadgeOuvert from '#lib/components/BadgeOuvert.svelte';
</script>

<section class="mx-auto max-w-5xl px-4 py-16">
  <BadgeOuvert />
  <h1 class="mt-4 text-4xl font-bold">{restaurant.nom}</h1>
  <p class="mt-2 text-lg text-gray-600">{restaurant.slogan}</p>
</section>