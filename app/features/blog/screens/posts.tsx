/**
 * Blog Posts Screen
 *
 * This component displays a list of blog posts from MDX files in the docs directory.
 * It uses mdx-bundler to extract frontmatter from MDX files and renders a grid of
 * blog post cards with images, titles, descriptions, and metadata.
 *
 * The blog implementation demonstrates:
 * 1. MDX content handling with frontmatter extraction
 * 2. File system operations for reading blog content
 * 3. Responsive grid layout for different screen sizes
 * 4. View transitions for smooth navigation between pages
 */
import type { Route } from "./+types/posts";

import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import { Lock } from "lucide-react";

import { Badge } from "~/core/components/ui/badge";
import i18next from "~/core/lib/i18next.server";
import makeServerClient from "~/core/lib/supa-client.server";
import { BlogPostsFilters } from "~/features/blog/components/blog-posts-filters";
import {
  getBlogCategories,
  getBlogList,
  getBlogMonths,
  getBlogSeries,
  getBlogYears,
  isBlogOwnerEmail,
} from "~/features/blog/lib/blog-index.server";
import { toBlogLocaleDateString } from "~/features/blog/lib/blog-date-locale";


/**
 * Meta function for the blog posts page
 *
 * Sets the page title using the application name from environment variables
 * and adds a meta description for SEO purposes
 */
export const meta: Route.MetaFunction = () => {
  return [
    { title: `Supablog | ${import.meta.env.VITE_APP_NAME}` },
    { name: "description", content: "Follow our development journey!" },
  ];
};

/**
 * Interface defining the structure of MDX frontmatter
 *
 * Each MDX blog post file must include these metadata fields in its frontmatter:
 * - title: The title of the blog post
 * - description: A brief summary of the post content
 * - date: Publication date (used for sorting)
 * - category: The post category for filtering/grouping
 * - author: The name of the post author
 * - slug: URL-friendly identifier for the post
 */
/**
 * Loader function for the blog posts page
 *
 * This function reads all MDX files from the docs directory and extracts their frontmatter:
 * 1. Determines the path to the docs directory containing MDX blog posts
 * 2. Reads all files in the directory and filters for .mdx files
 * 3. Processes each MDX file to extract its frontmatter metadata
 * 4. Sorts the posts by date (newest first)
 * 5. Returns the frontmatter data to be used by the component
 *
 * @returns Object containing an array of blog post frontmatter data
 */
export async function loader({ request }: Route.LoaderArgs) {
  const locale = await i18next.getLocale(request);
  const url = new URL(request.url);
  const category = url.searchParams.get("category");
  const series = url.searchParams.get("series");
  const q = url.searchParams.get("q");
  const year = url.searchParams.get("year");
  const month = url.searchParams.get("month");
  const sortParam = url.searchParams.get("sort");
  const sort = sortParam === "oldest" ? "oldest" : "latest";

  const [client] = makeServerClient(request);
  const {
    data: { user },
  } = await client.auth.getUser();
  const isOwner = isBlogOwnerEmail(user?.email);

  const entries = await getBlogList({
    lang: locale,
    category,
    series,
    q,
    year,
    month,
    sort,
    includePrivate: true,
  });

  // Non-owners only get a locked placeholder for private posts: no title,
  // description, image, body, or real slug reaches the browser.
  const searching = Boolean(q?.trim());
  const cards = entries.flatMap((entry, index) => {
    const locked = entry.visibility === "private" && !isOwner;
    if (locked && searching) return [];
    return [
      locked
        ? {
            ...entry,
            slug: `private-${index}`,
            title: "",
            description: "",
            author: "",
            date: "",
            category: "",
            tags: [],
            series: "",
            image: undefined,
            bodyText: "",
            filePath: "",
            fileSlug: "",
            fileDate: "",
            translationKey: "",
            locked,
          }
        : { ...entry, locked },
    ];
  });

  const allEntriesInLang = await getBlogList({
    lang: locale,
    includePrivate: isOwner,
  });
  const categories = getBlogCategories(allEntriesInLang);
  const seriesList = getBlogSeries(allEntriesInLang);
  const years = getBlogYears(allEntriesInLang);
  const months = getBlogMonths(
    allEntriesInLang,
    year && /^\d{4}$/.test(year) ? year : undefined,
  );

  const sortedCategories = [...categories].sort((a, b) =>
    a.localeCompare(b, undefined, { sensitivity: "base" }),
  );

  return {
    frontmatters: cards,
    categories: sortedCategories,
    seriesList,
    years,
    months,
    activeCategory: category ?? "",
    activeSeries: series ?? "",
    searchQuery: q ?? "",
    activeYear: year ?? "",
    activeMonth: month ?? "",
    sort,
  };
}

/**
 * Blog Posts Component
 *
 * This component renders the blog posts page with a header and a grid of blog post cards.
 * Each card displays:
 * - Featured image (matching the post slug)
 * - Category badge
 * - Post title
 * - Post description
 * - Author and date information
 *
 * The component uses responsive design with different layouts for mobile and desktop:
 * - Single column on mobile devices
 * - Three-column grid on desktop devices
 *
 * It also implements view transitions for smooth navigation between the posts list
 * and individual post pages.
 *
 * @param loaderData - Data from the loader containing blog post frontmatter
 */
export default function Posts({
  loaderData: {
    frontmatters,
    categories,
    seriesList,
    years,
    months,
    activeCategory,
    activeSeries,
    searchQuery,
    activeYear,
    activeMonth,
    sort,
  },
}: Route.ComponentProps) {
  const { t, i18n } = useTranslation();

  return (
    <div className="flex flex-col gap-6 md:gap-8">
      {/* Page header with title and subtitle */}
      <header className="flex flex-col items-center">
        <h1 className="text-center text-3xl font-semibold tracking-tight md:text-5xl">
          Jinu's Blog
        </h1>
        <p className="text-muted-foreground mt-1.5 text-center font-medium md:text-lg">
          {t("blog.posts.subtitle")}
        </p>
      </header>

      {/* 필터와 그리드를 같은 폭 블록에 두고 좌측 정렬 */}
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 md:gap-8 px-4 sm:px-6">
        <BlogPostsFilters
          categories={categories}
          seriesList={seriesList}
          years={years}
          months={months}
          activeCategory={activeCategory}
          activeSeries={activeSeries}
          activeYear={activeYear}
          activeMonth={activeMonth}
          searchQuery={searchQuery}
          sort={sort === "oldest" ? "oldest" : "latest"}
        />

        {/* 1열: 모바일 · md~: 태블릿/데스크톱 3열 · xl+: 4열 */}
        <div className="grid w-full grid-cols-1 gap-10 sm:gap-8 md:grid-cols-3 md:gap-6 xl:grid-cols-4 xl:gap-6">
        {frontmatters.map((frontmatter) =>
          frontmatter.locked ? (
            <div key={frontmatter.slug} className="flex flex-col gap-3 md:gap-4">
              <div className="from-muted/70 via-muted/30 relative flex aspect-[4/3] w-full flex-col items-center justify-center gap-3 overflow-hidden rounded-xl border border-dashed bg-gradient-to-br to-transparent px-6 text-center">
                <div
                  aria-hidden
                  className="absolute inset-0 opacity-[0.35] [background-image:radial-gradient(circle_at_1px_1px,var(--color-muted-foreground)_1px,transparent_0)] [background-size:22px_22px]"
                />
                <Badge
                  variant="secondary"
                  className="absolute top-3 left-3 inline-flex items-center gap-1.5"
                >
                  <Lock className="size-3.5" aria-hidden />
                  {t("blog.posts.privateLabel")}
                </Badge>
                <span className="bg-background/70 relative flex size-14 items-center justify-center rounded-full border shadow-sm">
                  <Lock className="text-muted-foreground size-6" aria-hidden />
                </span>
                <span className="relative text-base font-semibold md:text-lg">
                  {t("blog.posts.privateTitle")}
                </span>
                <span className="text-muted-foreground relative text-sm text-pretty">
                  {t("blog.posts.privateDescription")}
                </span>
              </div>
            </div>
          ) : (
          <Link
            to={`/blog/${frontmatter.slug}`}
            key={frontmatter.slug}
            className="flex flex-col gap-3 md:gap-4"
            viewTransition // Enable smooth transitions between pages
          >
            {/* Post featured image */}
            <img
              src={frontmatter.image ?? `/blog/${frontmatter.slug}.jpg`}
              alt={frontmatter.title}
              className="aspect-[4/3] w-full rounded-xl object-cover object-center"
            />
            {/* Category and series badges */}
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary" className="text-sm">
                {frontmatter.category}
              </Badge>
              {frontmatter.series ? (
                <Badge variant="outline" className="text-sm">
                  {frontmatter.series}
                </Badge>
              ) : null}
              {frontmatter.visibility === "private" ? (
                <Badge variant="outline" className="text-sm">
                  <Lock className="size-3.5" aria-hidden />
                  {t("blog.posts.privateLabel")}
                </Badge>
              ) : null}
            </div>
            <div>
              {/* Post title */}
              <h2 className="text-lg font-bold md:text-xl">
                {frontmatter.title}
              </h2>
              {/* Post description */}
              <p className="text-muted-foreground text-pretty text-base md:text-[1.05rem]">
                {frontmatter.description}
              </p>
              {/* Author and date information */}
              <span className="text-muted-foreground mt-2 block text-sm">
                {t("blog.posts.metaLine", {
                  author: frontmatter.author,
                  date: toBlogLocaleDateString(
                    frontmatter.date,
                    i18n.language,
                  ),
                  interpolation: { escapeValue: false },
                })}
              </span>
            </div>
          </Link>
          )
        )}
        </div>
      </div>
    </div>
  );
}
