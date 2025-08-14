import { useSearchTvShows } from "@/api";
import { useCallback, useMemo, useState } from "react";
import SearchInput from "@/components/SearchInput";
import Card from "@/components/Card";
import Tag from "@/components/Tag";
import Modal from "@/components/Modal";
import { useDebouncedCallback } from "use-debounce";
import { ITVShow } from "@/api/hooks/useSearchTvShows/types";
import Image from "@/components/Image";

export default function Home() {
  const [search, setSearch] = useState();
  const [selectedGenre, setSelectedGenre] = useState<string | null>(null);
  const [selectedShow, setSelectedShow] = useState<ITVShow | null>(null);
  const { data, isLoading, isError, error, isFetched } =
    useSearchTvShows(search);

  const onSearch = useCallback((value: string) => {
    setSelectedGenre(null);
    setSearch(value);
  }, []);

  const debouncedSearch = useDebouncedCallback(
    (value: string) => onSearch(value),
    500
  );

  const genres = useMemo(() => {
    return Array.from<string>(
      new Set(data?.map(({ show }) => show.genres).flat())
    );
  }, [data]);

  const shows = useMemo(() => {
    return data?.filter(({ show }) => {
      if (selectedGenre) {
        return show.genres.includes(selectedGenre);
      }

      return true;
    });
  }, [data, selectedGenre]);

  return (
    <div className="flex flex-col gap-4">
      <SearchInput
        onInput={(event: React.ChangeEvent<HTMLInputElement>) =>
          debouncedSearch(event.target.value)
        }
        onSearch={onSearch}
      />

      <ul className="flex gap-2 flex-wrap">
        {genres?.map((genre) => (
          <li key={genre}>
            <Tag
              className={`cursor-pointer`}
              closable={selectedGenre === genre}
              onClose={() => setSelectedGenre(null)}
              onClick={() => setSelectedGenre(genre)}
              color={selectedGenre === genre ? "blue" : "default"}
            >
              {genre}
            </Tag>
          </li>
        ))}
      </ul>

      {isLoading && <div>Loading...</div>}

      {isError && <div>Failed to load TV shows: {error.message}</div>}

      {!isFetched && !isLoading && <div>Try to search for a TV show</div>}

      {!isLoading && !isError && !!search && !shows?.length && (
        <div>No shows found for "{search}"</div>
      )}

      {shows?.map((show) => (
        <Card
          className="cursor-pointer hover:scale-105 transition-all duration-300"
          key={show.show.id}
          onClick={() => setSelectedShow(show)}
        >
          <Card.Meta
            title={show.show.name}
            description={show.show.genres.join(", ")}
            avatar={
              <Image
                onClick={(event: React.MouseEvent<HTMLImageElement>) =>
                  event.stopPropagation()
                }
                src={show.show.image?.medium}
              />
            }
          />
        </Card>
      ))}

      <Modal
        open={!!selectedShow}
        onCancel={() => setSelectedShow(null)}
        onOk={() => setSelectedShow(null)}
        onClose={() => setSelectedShow(null)}
      >
        <h2 className="text-2xl font-bold mb-4">{selectedShow?.show.name}</h2>
        <p
          dangerouslySetInnerHTML={{
            __html: selectedShow?.show.summary || "",
          }}
        />
      </Modal>
    </div>
  );
}
