const API_URL = "/api";

export const getAllPosts = async () => {
  // TODO:
  // 1. Fetch all posts from `${API_URL}/posts`.
  // 2. Handle non-ok responses (e.g., if (!response.ok) throw new Error(...)).
  // 3. Parse and return the JSON data.
  // 4. Wrap in a try...catch block to handle errors.
  // Return an empty array for now to prevent UI crashes.
  try {
    const response = await fetch(`${API_URL}/posts`);
    if (!response.ok) {
      throw new Error(`Error, The response Status Code is ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    throw new Error("Error Occurred");
  }
};

export const getPostDetails = async (postId) => {
  // TODO:
  // 1. Fetch a single post from `${API_URL}/posts/${postId}`.
  // 2. Fetch comments for that post from `${API_URL}/posts/${postId}/comments`.
  // 3. Handle errors for *both* fetches.
  // 4. Return an object containing both: { post: postData, comments: commentsData }

  const postUrl = `${API_URL}/posts/${postId}`;
  const postResponse = await fetch(postUrl);
  if (!postResponse.ok) {
    throw new Error(
      `Error, The post response Status Code is ${postResponse.status})`,
    );
  }
  const post = await postResponse.json();

  const commentsResponse = await fetch(`${postUrl}/comments`);
  if (!commentsResponse.ok) {
    throw new Error(
      `Error, The comments response Status Code is ${commentsResponse.status}`,
    );
  }
  const comments = await commentsResponse.json();

  return { post, comments };
};

export const createNewPost = async (newPostData) => {
  // `newPostData` will be an object like { name: '...', content: '...' }
  // TODO:
  // 1. Send a `POST` request to `${API_URL}/posts`.
  // 2. The request `method` should be `'POST'`.
  // 3. The `headers` should include `'Content-Type': 'application/json'`.
  // 4. The `body` should be `JSON.stringify(newPostData)`.
  // 5. Handle errors.
  const response = await fetch(`${API_URL}/posts`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newPostData),
  });

  if (!response.ok) {
    throw new Error(`Could not create post (HTTP ${response.status})`);
  }
};

export const createNewComment = async (postId, newCommentData) => {
  // `newCommentData` will be an object like { comment: '...' }
  // TODO:
  // 1. Send a `POST` request to `${API_URL}/posts/${postId}/comments`.
  // 2. Include the correct `method`, `headers`, and `body` (JSON-stringified).
  // 3. Handle errors.
  const response = await fetch(`${API_URL}/posts/${postId}/comments`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newCommentData),
  });

  if (!response.ok) {
    throw new Error(
      `Could not create comment for post ${postId} (HTTP ${response.status})`,
    );
  }
};
