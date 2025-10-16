"use client";
import React, { useState, useEffect } from "react";
import styles from "./page.module.css";
import { GoChevronDown } from "react-icons/go";
import { PiSlidersHorizontalLight } from "react-icons/pi";
import { IoClose } from "react-icons/io5";
import { API_URL } from "@/app/congif";
import BestProduct from "@/app/components/bestproduct/BestProduct";

const ProductCategoryClient = ({category}) => {
  
 
  console.log("Categ line 13",category)
  const [openFilter, setOpenFilter] = useState("");
  const [mobileOpenFilter, setMobileOpenFilter] = useState("");
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedFilters, setSelectedFilters] = useState({
    purpose: [],
    bead: [],
    plating: [],
    mukhi: [],
  });
  const [loading, setLoading] = useState(true);
  const [categoryExists, setCategoryExists] = useState(true);

  // Viewport and desktop panel visibility
  const [isMobile, setIsMobile] = useState(false);
  const [showFilterPanel, setShowFilterPanel] = useState(true);

  // Mobile overlay state
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [tempFilters, setTempFilters] = useState(null);

  // Detect viewport
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const getFilterOptions = () => {
    const options = { purpose: {}, bead: {}, plating: {}, mukhi: {} };

    products.forEach((product) => {
      if (product.purpose && Array.isArray(product.purpose)) {
        product.purpose.forEach((p) => {
          options.purpose[p] = (options.purpose[p] || 0) + 1;
        });
      }
      if (product.bead && Array.isArray(product.bead)) {
        product.bead.forEach((b) => {
          options.bead[b] = (options.bead[b] || 0) + 1;
        });
      }
      if (product.plating && Array.isArray(product.plating)) {
        product.plating.forEach((p) => {
          options.plating[p] = (options.plating[p] || 0) + 1;
        });
      }
      if (product.mukhi && Array.isArray(product.mukhi)) {
        product.mukhi.forEach((m) => {
          options.mukhi[m] = (options.mukhi[m] || 0) + 1;
        });
      }
    });

    return options;
  };

  const filterOptions = getFilterOptions();

  const getProductByCategory = async () => {
    try {
      setLoading(true);
      const res = await fetch(
        `${API_URL}/product.php/?path=get-product-by-category&category=${category}`,
        {
          method: "GET",
          headers: { "Content-Type": "application/json" },
          cache: 'no-store'
        }
      );

      if (!res.ok) {
        throw new Error('Failed to fetch products');
      }

      const data = await res.json();
      
      if (!data.data || data.data.length === 0) {
        setCategoryExists(false);
      } else {
        setProducts(data.data);
        setFilteredProducts(data.data);
        setCategoryExists(true);
      }
    } catch (error) {
      console.log("Error fetching products", error);
      setCategoryExists(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    applyFilters();
  }, [selectedFilters, products]);

  useEffect(() => {
    if (category) {
      getProductByCategory();
    }
  }, [category]);

  const toggleFilter = (filter) => {
    setOpenFilter((prev) => (prev === filter ? "" : filter));
  };

  const toggleMobileFilterSection = (filter) => {
    setMobileOpenFilter((prev) => (prev === filter ? "" : filter));
  };

  const handleFilterChange = (filterType, value) => {
    setSelectedFilters((prev) => {
      const current = [...prev[filterType]];
      const i = current.indexOf(value);
      if (i > -1) current.splice(i, 1);
      else current.push(value);
      return { ...prev, [filterType]: current };
    });
  };

  const changeFormat = (category) => {
    const cate = category.split("-");
    console.log("cate inside", cate);
    return cate.map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(" ");
  };

  const applyFilters = () => {
    let filtered = [...products];

    if (selectedFilters.purpose.length > 0) {
      filtered = filtered.filter((product) =>
        product?.purpose?.some((p) => selectedFilters.purpose.includes(p))
      );
    }
    if (selectedFilters.bead.length > 0) {
      filtered = filtered.filter((product) =>
        product?.bead?.some((b) => selectedFilters.bead.includes(b))
      );
    }
    if (selectedFilters.plating.length > 0) {
      filtered = filtered.filter((product) =>
        product?.plating?.some((p) => selectedFilters.plating.includes(p))
      );
    }
    if (selectedFilters.mukhi.length > 0) {
      filtered = filtered.filter((product) =>
        product?.mukhi?.some((m) => selectedFilters.mukhi.includes(m))
      );
    }

    setFilteredProducts(filtered);
  };

  const clearAllFilters = () => {
    const cleared = { purpose: [], bead: [], plating: [], mukhi: [] };
    setSelectedFilters(cleared);
    if (mobileFiltersOpen) setTempFilters(cleared);
  };

  const isFilterSelected = (filterType, value) =>
    selectedFilters[filterType].includes(value);

  const getActiveFiltersCount = () =>
    Object.values(selectedFilters).reduce((t, arr) => t + arr.length, 0);

  // Mobile overlay functions
  const openMobileFilters = () => {
    setTempFilters({ ...selectedFilters });
    setMobileOpenFilter("");
    setMobileFiltersOpen(true);
  };

  const closeMobileFilters = () => {
    setMobileFiltersOpen(false);
    setTempFilters(null);
    setMobileOpenFilter("");
  };

  const applyMobileFilters = () => {
    setSelectedFilters(tempFilters);
    setMobileFiltersOpen(false);
  };

  const handleMobileFilterChange = (filterType, value) => {
    setTempFilters((prev) => {
      const current = [...prev[filterType]];
      const i = current.indexOf(value);
      if (i > -1) current.splice(i, 1);
      else current.push(value);
      return { ...prev, [filterType]: current };
    });
  };

  const isMobileFilterSelected = (filterType, value) =>
    tempFilters?.[filterType]?.includes(value) || false;

  // Global filter toggle from sorting bar
  const handleGlobalFilterToggle = () => {
    if (isMobile) {
      mobileFiltersOpen ? closeMobileFilters() : openMobileFilters();
    } else {
      setShowFilterPanel((prev) => !prev);
    }
  };

  // Render one filter block; dropdown behavior on both desktop and mobile popup
  const renderFilterOptions = (filterType, options, isMobileMode = false) => {
    if (!options || Object.keys(options).length === 0) return null;

    const isSelected = isMobileMode ? isMobileFilterSelected : isFilterSelected;
    const handleChange = isMobileMode
      ? handleMobileFilterChange
      : handleFilterChange;
    const currentFilters = isMobileMode
      ? tempFilters ?? selectedFilters
      : selectedFilters;
    const isOpen = isMobileMode
      ? mobileOpenFilter === filterType
      : openFilter === filterType;

    const onHeaderClick = isMobileMode
      ? () => toggleMobileFilterSection(filterType)
      : () => toggleFilter(filterType);

    return (
      <div className={styles.filterSecDiv}>
        <div className={styles.filterPanelDiv} onClick={onHeaderClick}>
          <p className={styles.filterPTag}>
            {filterType.charAt(0).toUpperCase() + filterType.slice(1)}
            {currentFilters && currentFilters[filterType].length > 0 && (
              <span className={styles.filterCount}>
                ({currentFilters[filterType].length})
              </span>
            )}
          </p>
          <GoChevronDown
            className={`${styles.chevron} ${isOpen ? styles.rotateUp : ""}`}
          />
        </div>

        {isOpen && (
          <div className={styles.filterOptions}>
            {Object.entries(options)
              .sort(([a], [b]) => a.localeCompare(b))
              .map(([value, count]) => (
                <div key={value} className={styles.filterOption}>
                  <label className={styles.filterLabel}>
                    <input
                      className={styles.checkboxType}
                      type="checkbox"
                      checked={isSelected(filterType, value)}
                      onChange={() => handleChange(filterType, value)}
                    />
                    <span className={styles.filterText}>{value}</span>
                  </label>
                  <span className={styles.filterCount}>({count})</span>
                </div>
              ))}
          </div>
        )}
      </div>
    );
  };

  const renderFilterSection = (isMobileMode = false) => (
    <>
      {Object.keys(filterOptions.purpose).length > 0 &&
        renderFilterOptions("purpose", filterOptions.purpose, isMobileMode)}
      {Object.keys(filterOptions.bead).length > 0 &&
        renderFilterOptions("bead", filterOptions.bead, isMobileMode)}
      {Object.keys(filterOptions.plating).length > 0 &&
        renderFilterOptions("plating", filterOptions.plating, isMobileMode)}
      {Object.keys(filterOptions.mukhi).length > 0 &&
        renderFilterOptions("mukhi", filterOptions.mukhi, isMobileMode)}

      <div className={styles.filterSecDiv}>
        <div
          className={styles.filterPanelDiv}
          onClick={
            isMobileMode
              ? () => toggleMobileFilterSection("price")
              : () => toggleFilter("price")
          }
        >
          <p className={styles.filterPTag}>Price</p>
          <GoChevronDown
            className={`${styles.chevron} ${
              (isMobileMode ? mobileOpenFilter === "price" : openFilter === "price")
                ? styles.rotateUp
                : ""
            }`}
          />
        </div>
        {(isMobileMode ? mobileOpenFilter === "price" : openFilter === "price") && (
          <>
            <div className={styles.dropdownContent}>
              <div className={styles.dropdownContentInput}>
                <input placeholder="₹ 0" />
                <input placeholder="₹ 4999" />
              </div>
            </div>
            <input type="range" className={styles.priceRange} />
          </>
        )}
      </div>
    </>
  );

  const renderSelectedChips = (filtersObj, onRemove) => (
    <div className={styles.activeFilterTags}>
      {Object.entries(filtersObj).map(([filterType, values]) =>
        values.map((value) => (
          <span
            key={`${filterType}-${value}`}
            className={styles.activeFilterTag}
          >
            {filterType}: {value}
            <button
              onClick={() => onRemove(filterType, value)}
              className={styles.removeFilterBtn}
              aria-label={`Remove ${filterType} ${value}`}
            >
              ×
            </button>
          </span>
        ))
      )}
    </div>
  );

  // Loading state
  if (loading) {
    return (
      <div className={styles.loadingContainer}>
        <div className={styles.loadingSpinner}></div>
        <p>Loading products...</p>
      </div>
    );
  }

  // Error state - category not found
  if (!categoryExists) {
    return (
      <div className={styles.errorContainer}>
        <h2>Category Not Found</h2>
        <p>The category "{changeFormat(category)}" does not exist or has no products.</p>
        <button 
          className={styles.backButton}
          onClick={() => window.history.back()}
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className={styles.mainContainer}>
      <div className={styles.mainHeading}>
        <h1>{changeFormat(category)}</h1>
        <p className={styles.productCount}>
          {filteredProducts.length} product
          {filteredProducts.length !== 1 ? "s" : ""} found
        </p>
      </div>

      {/* Desktop active filters (hidden on mobile) */}
      {getActiveFiltersCount() > 0 && (
        <div className={styles.activeFilters}>
          <div className={styles.activeFiltersHeader}>
            <span>Active Filters:</span>
            <button className={styles.clearAllBtn} onClick={clearAllFilters}>
              Clear All
            </button>
          </div>
          {renderSelectedChips(selectedFilters, handleFilterChange)}
        </div>
      )}

      {/* Sorting and Filter Toggle Bar */}
      <div className={styles.filterAndSort}>
        <div className={styles.filterSortText}>
          <div
            className={`${styles.sortText} ${styles.filterTrigger}`}
            role="button"
            aria-pressed={isMobile ? mobileFiltersOpen : showFilterPanel}
            onClick={handleGlobalFilterToggle}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ")
                handleGlobalFilterToggle();
            }}
          >
            <PiSlidersHorizontalLight size={28} />
            <strong>Filter</strong>
            {getActiveFiltersCount() > 0 && (
              <span className={styles.activeFilterIndicator}>
                {getActiveFiltersCount()}
              </span>
            )}
          </div>

          <div className={styles.borderBwt}></div>

          <div className={styles.sortText}>
            <strong>Sort By</strong>
            <p>Best Selling</p>
            <GoChevronDown />
          </div>
        </div>
      </div>

      <div
        className={`${styles.filterOptionAndProduct} ${
          !showFilterPanel ? styles.noFilterPanel : ""
        }`}
      >
        {showFilterPanel && (
          <div className={styles.filterPanel}>{renderFilterSection(false)}</div>
        )}

        <div className={styles.productCard}>
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product, index) => (
              <BestProduct key={product.id || index} product={product} />
            ))
          ) : (
            <div className={styles.noProducts}>
              <p>No products found matching your filters.</p>
              {getActiveFiltersCount() > 0 && (
                <button
                  className={styles.clearFiltersBtn}
                  onClick={clearAllFilters}
                >
                  Clear filters to see all products
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Overlay (conditionally rendered) */}
      {mobileFiltersOpen && (
        <div
          className={`${styles.filterOverlay} ${styles.active}`}
          onClick={closeMobileFilters}
          role="dialog"
          aria-modal="true"
        >
          <div
            className={`${styles.filterSidebar} ${styles.active}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.filterSidebarHeader}>
              <h2 className={styles.filterSidebarTitle}>Filters</h2>
              <button
                className={styles.closeFilterBtn}
                onClick={closeMobileFilters}
                aria-label="Close filters"
              >
                <IoClose />
              </button>
            </div>

            {/* Selected chips at top of popup, with Clear All */}
            {tempFilters && (
              <div className={styles.activeFiltersMobile}>
                <div className={styles.activeFiltersHeader}>
                  <span>Selected:</span>
                  <button
                    className={styles.clearAllBtn}
                    onClick={clearAllFilters}
                  >
                    Clear All
                  </button>
                </div>
                {renderSelectedChips(tempFilters, handleMobileFilterChange)}
              </div>
            )}

            {/* Dropdown sections on mobile (collapsed by default) */}
            {tempFilters && renderFilterSection(true)}

            <button
              className={styles.applyFiltersBtn}
              onClick={applyMobileFilters}
            >
              Apply Filters
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductCategoryClient;