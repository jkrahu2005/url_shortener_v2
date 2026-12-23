import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import toast from "react-hot-toast";

import {
  getUserUrls,
  deleteUrl,
  getUrlAnalytics,
} from "../../api/urlApi";

import LinkCard from "./LinkCard";
import EmptyState from "./EmptyState";
import AnalyticsModal from "./AnalyticsModal";
import DeleteConfirmModal from "./DeleteConfirmModal";

function RecentLinks() {
  const [urls, setUrls] = useState([]);
  const [loading, setLoading] = useState(true);

  const [analytics, setAnalytics] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedUrlId, setSelectedUrlId] = useState(null);

  useEffect(() => {
    let isCancelled = false;

    async function fetchUrls() {
      try {
        setLoading(true);
        const response = await getUserUrls();
        if (!isCancelled) {
          setUrls(response.data.data);
        }
      } catch (err) {
        console.error("Fetch URLs Error:", err);
      } finally {
        if (!isCancelled) {
          setLoading(false);
        }
      }
    }

    fetchUrls();

    return () => {
      isCancelled = true;
    };
  }, []);

  const handleCopy = async (url) => {
    try {
      await navigator.clipboard.writeText(url.shortUrl);
      toast.success("Short URL copied!");
    } catch (err) {
      console.error("Copy Error:", err);
    }
  };

  const handleDelete = (id) => {
    setSelectedUrlId(id);
    setDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    try {
      await deleteUrl(selectedUrlId);
      toast.success("URL deleted successfully!");
      setUrls((prev) => prev.filter((url) => url.id !== selectedUrlId));
    } catch (err) {
      console.error("Delete URL Error:", err);
      toast.error(err.response?.data?.message || "Unable to delete URL.");
    } finally {
      setDeleteModalOpen(false);
      setSelectedUrlId(null);
    }
  };

  const handleAnalytics = async (url) => {
    try {
      const response = await getUrlAnalytics(url.id);
      setAnalytics(response.data.data);
      setModalOpen(true);
    } catch (err) {
      console.error("Analytics Error:", err);
      toast.error(err.response?.data?.message || "Unable to load analytics.");
    }
  };

  if (loading) {
    return (
      <div id="recent-links" className="mt-8">
        <h2 className="mb-5 text-xl font-extrabold text-secondary">
          Links
        </h2>

        <div className="space-y-3">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-24 animate-pulse rounded-xl border border-base-300 bg-base-100"
            />
          ))}
        </div>
      </div>
    );
  }

  if (!loading && urls.length === 0) {
    return <EmptyState />;
  }

  const filteredUrls = urls.filter((url) => {
    const query = searchTerm.toLowerCase();
    return (
      url.longUrl.toLowerCase().includes(query) ||
      url.shortUrl.toLowerCase().includes(query)
    );
  });

  return (
    <>
      <section id="recent-links" className="mt-8">
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-xl font-extrabold tracking-tight text-secondary">
              Links ({urls.length})
            </h2>
            <p className="mt-0.5 text-sm text-base-content/60">
              Manage all your shortened URLs from one place.
            </p>
          </div>

          <label className="input input-bordered flex h-10 w-full items-center gap-2 rounded-lg border-base-300 bg-base-100 sm:w-80">
            <Search size={16} className="text-base-content/40" />
            <input
              type="text"
              placeholder="Search short or long URL..."
              className="grow text-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </label>
        </div>

        <div className="space-y-3">
          {filteredUrls.map((url) => (
            <LinkCard
              key={url.id}
              url={url}
              onCopy={handleCopy}
              onDelete={handleDelete}
              onAnalytics={handleAnalytics}
            />
          ))}
        </div>

        {filteredUrls.length === 0 && (
          <div className="mt-4 rounded-xl border border-dashed border-base-300 bg-base-100 p-10 text-center">
            <h3 className="text-lg font-bold text-secondary">
              No matching URLs
            </h3>
            <p className="mt-1 text-sm text-base-content/60">
              Try another search keyword.
            </p>
          </div>
        )}
      </section>

      <AnalyticsModal
        open={modalOpen}
        analytics={analytics}
        onClose={() => {
          setModalOpen(false);
          setAnalytics(null);
        }}
      />

      <DeleteConfirmModal
        open={deleteModalOpen}
        onClose={() => {
          setDeleteModalOpen(false);
          setSelectedUrlId(null);
        }}
        onConfirm={confirmDelete}
      />
    </>
  );
}

export default RecentLinks;