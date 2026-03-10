import { defineStore } from "pinia";

interface Listing {
  _id: string;
  game: string;
  title: string;
  rank: string;
  level: number;
  price: number;
  description: string;
  skins: string[];
  images: string[];
  sellerId: any;
  status: string;
  views: number;
  favorites: number;
  featured: boolean;
  createdAt: string;
}

interface Pagination {
  page: number;
  limit: number;
  total: number;
  pages: number;
}

export const useListingsStore = defineStore("listings", {
  state: () => ({
    listings: [] as Listing[],
    featured: [] as Listing[],
    current: null as Listing | null,
    pagination: null as Pagination | null,
    games: [] as string[],
    loading: false,
    filters: {
      game: "",
      minPrice: "",
      maxPrice: "",
      rank: "",
      level: "",
      sort: "newest",
      search: "",
    },
  }),

  actions: {
    async fetchListings(page = 1) {
      this.loading = true;
      try {
        const { apiFetch } = useApi();
        const params = new URLSearchParams();
        params.set("page", String(page));
        if (this.filters.game) params.set("game", this.filters.game);
        if (this.filters.minPrice) params.set("minPrice", this.filters.minPrice);
        if (this.filters.maxPrice) params.set("maxPrice", this.filters.maxPrice);
        if (this.filters.rank) params.set("rank", this.filters.rank);
        if (this.filters.level) params.set("level", this.filters.level);
        if (this.filters.sort) params.set("sort", this.filters.sort);
        if (this.filters.search) params.set("search", this.filters.search);

        const data = await apiFetch<{ listings: Listing[]; pagination: Pagination }>(
          `/listings?${params.toString()}`
        );
        this.listings = data.listings;
        this.pagination = data.pagination;
      } finally {
        this.loading = false;
      }
    },

    async fetchFeatured() {
      try {
        const { apiFetch } = useApi();
        this.featured = await apiFetch<Listing[]>("/listings/featured");
      } catch {
        // silent
      }
    },

    async fetchGames() {
      try {
        const { apiFetch } = useApi();
        this.games = await apiFetch<string[]>("/listings/games");
      } catch {
        // silent
      }
    },

    async fetchListing(id: string) {
      this.loading = true;
      try {
        const { apiFetch } = useApi();
        this.current = await apiFetch<Listing>(`/listings/${id}`);
      } finally {
        this.loading = false;
      }
    },

    resetFilters() {
      this.filters = {
        game: "",
        minPrice: "",
        maxPrice: "",
        rank: "",
        level: "",
        sort: "newest",
        search: "",
      };
    },
  },
});
