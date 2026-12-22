import { Link, useLocation } from "react-router-dom";
import { BlogArticleAd } from "@/components/blog/BlogArticleAd";
import { BlogInArticleAd } from "@/components/blog/BlogInArticleAd";
import { ShareButtons } from "@/components/blog/ShareButtons";

export function ArticleByline() {
  const { pathname } = useLocation();

  return (
    <>
      <BlogArticleAd key={`top-ad-${pathname}`} />
      <BlogInArticleAd key={`in-article-ad-${pathname}`} />
      <div className="flex flex-col gap-1 mb-6 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4">
      <p className="text-sm text-text-muted">
        By{" "}
        <Link to="/about/" className="font-semibold text-accent underline underline-offset-2 hover:text-accent/80">
          Guide Catholic Editorial Team
        </Link>
      </p>
      <ShareButtons />
      </div>
    </>
  );
}
