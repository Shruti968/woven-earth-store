const API_URL = "http://localhost:5000";

export const getProducts = async () => {
  const res = await fetch(`${API_URL}/products`);
  return res.json();
};

export const getReviews = async () => {
  const res = await fetch(`${API_URL}/reviews`);
  return res.json();
};

export const subscribeNewsletter = async (email) => {
  const res = await fetch(`${API_URL}/newsletter`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email }),
  });

  return res.json();
};