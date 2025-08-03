export const fetcher = async (body = null, url, method) => {
  let options;

  if (body) {
    options = {
      method,
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(body),
    };
  } else {
    options = {
      method,
      headers: {
        "content-type": "application/json",
      },
    };
  }
  
  let res = await fetch(url, options);
  let data = await res.json();

  if (data?.status) {
    return data;
  } else {
    throw new console.error("failed to fetch");
  }
};
