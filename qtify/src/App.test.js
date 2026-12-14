import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';

jest.mock('./components/Carousel', () => {
  const React = require('react');
  return function MockCarousel({ ariaLabel, items, renderItem }) {
    return React.createElement(
      'div',
      {
        'aria-label': ariaLabel,
        'data-testid': 'carousel',
        role: 'region',
      },
      items.map((item, index) =>
        React.createElement(
          'div',
          { key: item.id || index },
          renderItem(item),
        ),
      ),
    );
  };
});

const albums = [
  {
    id: 'album-1',
    title: 'Bollywood Hits',
    image: 'https://example.com/bollywood.jpg',
    follows: 1200,
  },
  {
    id: 'album-2',
    title: 'Acoustic Sessions',
    image: 'https://example.com/acoustic.jpg',
    follows: 250,
  },
];

const newAlbums = [
  {
    id: 'new-album-1',
    title: 'Fresh Finds',
    image: 'https://example.com/fresh.jpg',
    follows: 320,
  },
];

const songs = [
  {
    id: 'song-1',
    title: 'Evening Train',
    image: 'https://example.com/evening-train.jpg',
    likes: 72,
    genre: { key: 'rock', label: 'Rock' },
  },
  {
    id: 'song-2',
    title: 'Quiet Morning',
    image: 'https://example.com/quiet-morning.jpg',
    likes: 18,
    genre: { key: 'jazz', label: 'Jazz' },
  },
];

const genres = {
  data: [
    { key: 'jazz', label: 'Jazz' },
    { key: 'rock', label: 'Rock' },
    { key: 'pop', label: 'Pop' },
    { key: 'blues', label: 'Blues' },
  ],
};

beforeEach(() => {
  global.fetch = jest.fn((endpoint) => {
    const payload = endpoint.endsWith('/albums/top')
      ? albums
      : endpoint.endsWith('/albums/new')
        ? newAlbums
        : endpoint.endsWith('/songs')
          ? songs
          : endpoint.endsWith('/genres')
            ? genres
            : [];
    return Promise.resolve({ ok: true, json: () => Promise.resolve(payload) });
  });
});

afterEach(() => {
  jest.restoreAllMocks();
});

test('loads top albums and filters them from the navbar search', async () => {
  render(<App />);

const topAlbumsSection = screen.getByRole('region', {
  name: 'Top Albums',
});

const newAlbumsSection = screen.getByRole('region', {
  name: 'New Albums',
});
  expect(
    await within(topAlbumsSection).findByRole('heading', { name: 'Bollywood Hits' }),
  ).toBeInTheDocument();
  expect(
    within(topAlbumsSection).getByRole('heading', { name: 'Acoustic Sessions' }),
  ).toBeInTheDocument();
  expect(
    within(newAlbumsSection).getByRole('heading', { name: 'Fresh Finds' }),
  ).toBeInTheDocument();
  expect(global.fetch).toHaveBeenCalledWith(
    'https://qtify-backend.labs.crio.do/albums/new',
    expect.any(Object),
  );

  fireEvent.change(screen.getByRole('searchbox', { name: 'Search albums' }), {
    target: { value: 'bollywood' },
  });

  expect(within(topAlbumsSection).getByRole('heading', { name: 'Bollywood Hits' })).toBeInTheDocument();
  expect(
    within(topAlbumsSection).queryByRole('heading', { name: 'Acoustic Sessions' }),
  ).not.toBeInTheDocument();
});


test('can expand and collapse the album section and open the feedback form', async () => {
  render(<App />);

  const topAlbumsSection = screen
    .getByRole('heading', { name: 'Top Albums' })
    .closest('section');

  expect(
    await within(topAlbumsSection).findByRole('heading', {
      name: 'Bollywood Hits',
    }),
  ).toBeInTheDocument();

  // Initially, the album section should be collapsed.
  const showAllButton = within(topAlbumsSection).getByRole('button', {
    name: 'Show All',
  });

  expect(showAllButton).toHaveAttribute('aria-expanded', 'false');
  expect(
    within(topAlbumsSection).getByRole('region', {
      name: 'Top Albums carousel',
    }),
  ).toBeInTheDocument();

  // Expand the album section.
  fireEvent.click(showAllButton);

  expect(
    within(topAlbumsSection).getByRole('button', { name: 'Collapse' }),
  ).toHaveAttribute('aria-expanded', 'true');

  // Collapse the album section again.
  fireEvent.click(
    within(topAlbumsSection).getByRole('button', { name: 'Collapse' }),
  );

  expect(
    within(topAlbumsSection).getByRole('region', {
      name: 'Top Albums carousel',
    }),
  ).toBeInTheDocument();

  expect(
    within(topAlbumsSection).getByRole('button', { name: 'Show All' }),
  ).toHaveAttribute('aria-expanded', 'false');

  // Verify the feedback form.
  fireEvent.click(screen.getByRole('button', { name: 'Give Feedback' }));

  expect(screen.getByRole('dialog')).toBeInTheDocument();

  expect(
    screen.getByRole('textbox', {
      name: 'How can we make Qtify better?',
    }),
  ).toBeInTheDocument();
});


test('filters real song-shaped data by genre and displays likes without a section toggle', async () => {
  render(<App />);

  const songsSection = screen.getByRole('heading', { name: 'Songs' }).closest('section');
  const allTab = await within(songsSection).findByRole('tab', { name: 'All' });
  expect(allTab).toHaveAttribute('aria-selected', 'true');
  expect(
    within(songsSection).getByRole('heading', { name: 'Evening Train' }),
  ).toBeInTheDocument();
  expect(
    within(songsSection).getByRole('heading', { name: 'Quiet Morning' }),
  ).toBeInTheDocument();
  expect(within(songsSection).getByText('72 likes')).toBeInTheDocument();
  expect(within(songsSection).queryByText(/follows?/i)).not.toBeInTheDocument();
  expect(within(songsSection).queryByRole('button', { name: 'Show All' })).not.toBeInTheDocument();

  fireEvent.click(within(songsSection).getByRole('tab', { name: 'Rock' }));
  expect(
    within(songsSection).getByRole('heading', { name: 'Evening Train' }),
  ).toBeInTheDocument();
  expect(
    within(songsSection).queryByRole('heading', { name: 'Quiet Morning' }),
  ).not.toBeInTheDocument();
});

test('shows an album API error and retries the failed album request', async () => {
  const originalFetch = global.fetch;
  let topRequestCount = 0;
  global.fetch = jest.fn((endpoint, options) => {
    if (endpoint.endsWith('/albums/top') && topRequestCount++ === 0) {
      return Promise.reject(new Error('Network unavailable'));
    }
    return originalFetch(endpoint, options);
  });

  render(<App />);

  const topAlbumsSection = screen.getByRole('heading', { name: 'Top Albums' }).closest('section');
  expect(await within(topAlbumsSection).findByRole('alert')).toHaveTextContent(
    'Unable to load albums: Network unavailable',
  );
  fireEvent.click(within(topAlbumsSection).getByRole('button', { name: 'Try again' }));

  expect(
    await within(topAlbumsSection).findByRole('heading', { name: 'Bollywood Hits' }),
  ).toBeInTheDocument();
  expect(
    global.fetch.mock.calls.filter(([endpoint]) => endpoint.endsWith('/top')),
  ).toHaveLength(2);
});
