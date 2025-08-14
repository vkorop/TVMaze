import { useQuery } from '@tanstack/react-query'
import { QueryKeys, Routes, useRequest } from '@/api'
import type { IUseSearchTvShows, IUseSearchTvShowsResponse } from './types';

export const useSearchTvShows = (search: string) => {
    const request = useRequest();

    return useQuery<IUseSearchTvShowsResponse, Error, IUseSearchTvShows>({
        enabled: !!search,
        queryKey: [QueryKeys.SEARCH_TVSHOWS, search],
        queryFn: () => request.get(Routes.SEARCH_TVSHOWS, {
            params: {
                search
            }
        }),
        select: ({ data }) => data,
    })
}