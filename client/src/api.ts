import type { ProjectItem } from './types';

export async function loadItems( setIsLoading: (loading: boolean) => void, setError: (err: Error | null) => void): Promise<ProjectItem[]> {
    setIsLoading(true);
    setError(null);

    const API_URL = (
        import.meta.env.VITE_API_URL || "http://localhost:3000"
        ).replace(/\/$/, "");

    try {
        const response = await fetch(`${API_URL}/api/items`);
        if (!response.ok) {
            throw new Error(`Failed to load items: ${response.statusText}`);
        }
        return response.json() as Promise<ProjectItem[]>;
    } catch (err) {
        setError(err as Error);
        throw err;
    } finally {
        setIsLoading(false);
    }
}