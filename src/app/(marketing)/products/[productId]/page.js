import React from "react";
export async function generateMetadata({ params }) {
  const id = params.productId;
  // /  const product = await fetch(`..../${id}`).then((res) =>
  // res.json()
  // )
  const title = await new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve(`T-shirt ${id}`);
    }, 100);
  });
  return {
    title: title,
    description: "demo description...",
  };
}
function ProductDetailPage({ params }) {
  return <div>ProductDetailPage-{params.productId}</div>;
}

export default ProductDetailPage;
