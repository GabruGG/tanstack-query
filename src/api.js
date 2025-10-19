export const getRandomUser = async () => {
  const url = "https://api.freeapi.app/api/v1/public/randomusers/user/random";
  const res = await fetch(url);
  return await res.json();
};

export const getPosts = async () => {
  const url = "http://localhost:3000/posts";
  const res = await fetch(url);
  return await res.json();
};

export const getTags = async () => {
  const url = "http://localhost:3000/tags";
  const res = await fetch(url);
  return await res.json();
};

export const addPost = async (post) => {
  const url = "http://localhost:3000/posts";
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(post),
  });
  return await res.json();
};
