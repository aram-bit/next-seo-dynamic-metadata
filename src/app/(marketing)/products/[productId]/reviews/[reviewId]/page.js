import { notFound } from "next/navigation";
import React from "react";

function Review({ params }) {
  if (parseInt(params.reviewId) > 100) notFound();
  return (
    <div>
      Review {params.reviewId} for product {params.productId}
    </div>
  );
}

export default Review;
