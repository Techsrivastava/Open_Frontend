import React from 'react';
import './Loading.css';

export const LoadingSpinner = () => (
  <div className="loading-spinner">
    <div className="spinner"></div>
  </div>
);

export const SkeletonLoader = ({ type = 'text', width = '100%', height = '20px' }) => (
  <div 
    className={`skeleton-loader ${type}`}
    style={{ width, height }}
  />
);

export const CardSkeleton = () => (
  <div className="card-skeleton">
    <SkeletonLoader type="image" height="200px" />
    <div className="card-content">
      <SkeletonLoader width="80%" />
      <SkeletonLoader width="60%" />
      <SkeletonLoader width="40%" />
    </div>
  </div>
);

export const ListSkeleton = ({ count = 3 }) => (
  <div className="list-skeleton">
    {Array(count).fill().map((_, index) => (
      <div key={index} className="list-item">
        <SkeletonLoader width="70%" />
        <SkeletonLoader width="40%" />
      </div>
    ))}
  </div>
);

export const GridSkeleton = ({ columns = 3, rows = 2 }) => (
  <div className="grid-skeleton" style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
    {Array(columns * rows).fill().map((_, index) => (
      <CardSkeleton key={index} />
    ))}
  </div>
);

export const PageSkeleton = () => (
  <div className="page-skeleton">
    <SkeletonLoader type="image" height="300px" width="100%" />
    <div className="page-content">
      <SkeletonLoader width="60%" height="40px" />
      <SkeletonLoader width="80%" />
      <SkeletonLoader width="70%" />
      <SkeletonLoader width="90%" />
      <GridSkeleton columns={3} rows={2} />
    </div>
  </div>
);

export const Loading = ({ type = 'spinner', ...props }) => {
  switch (type) {
    case 'spinner':
      return <LoadingSpinner />;
    case 'card':
      return <CardSkeleton />;
    case 'list':
      return <ListSkeleton {...props} />;
    case 'grid':
      return <GridSkeleton {...props} />;
    case 'page':
      return <PageSkeleton />;
    default:
      return <LoadingSpinner />;
  }
};

export default Loading; 