import { useState } from "react";
import { AllItems } from "../../data/data";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

export interface CatalogItem {
  id: string | number;
  title: string;
  image: string;
  link?: string;
}

const ITEMS_PER_PAGE = 4;

export const Flippingitems = () => {
  const catalogData: CatalogItem[] = AllItems;
  const [pageIndex, setPageIndex] = useState<number>(0);

  const totalPages: number = Math.max(1, Math.ceil(catalogData.length / ITEMS_PER_PAGE));
  const currentPage: number = Math.floor(pageIndex / ITEMS_PER_PAGE) + 1;

  const visibleItems: CatalogItem[] = catalogData.slice(
    pageIndex,
    pageIndex + ITEMS_PER_PAGE
  );

  const nextPage = (): void => {
    setPageIndex((prev) =>
      prev + ITEMS_PER_PAGE < catalogData.length ? prev + ITEMS_PER_PAGE : prev
    );
  };

  const prevPage = (): void => {
    setPageIndex((prev) => Math.max(prev - ITEMS_PER_PAGE, 0));
  };

  return (
    <section className="position-relative text-center pb-5">
      <div className="container">
        <div className="py-4">
          <p className="mb-0 text-center fs-4 fw-bold text-header">Curated Collections</p>
          <p className="m-0 text-center fs-2 fw-bold">Timeless Designs for Every Celebration</p>
        </div>

        <div className="row justify-content-center g-4">
          {visibleItems.map((item) => (
            <div className="col-sm-6 col-md-3" key={item.id}>
              <div
                className={`card shadow rounded-3 ${
                  item.link ? "card-feature" : "card-soon"
                } position-relative overflow-hidden`}
              >
                {item.link && (
                  <a href={item.link} target="_blank" rel="noreferrer">
                    <p className="position-absolute top-50 start-50 translate-middle fw-bold fs-4 text-white">
                      View
                    </p>
                  </a>
                )}
                <img className="w-100 rounded-3" src={item.image} alt={item.title} />
                <p className="position-absolute bg-white bg-opacity-75 px-3 bottom-0 end-0 m-0">
                  {item.title}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="d-flex justify-content-center align-items-center gap-3 mt-4">
          <button
            type="button"
            onClick={prevPage}
            disabled={pageIndex === 0}
            className="btn btn-outline-secondary"
            aria-label="Halaman sebelumnya"
          >
            <IoIosArrowBack />
          </button>
          <p className="m-0 fw-semibold">
            {currentPage} / {totalPages}
          </p>
          <button
            type="button"
            onClick={nextPage}
            disabled={pageIndex + ITEMS_PER_PAGE >= catalogData.length}
            className="btn btn-outline-secondary"
            aria-label="Halaman berikutnya"
          >
            <IoIosArrowForward />
          </button>
        </div>
      </div>
    </section>
  );
};
