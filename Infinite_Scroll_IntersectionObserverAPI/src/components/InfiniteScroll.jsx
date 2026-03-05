import { useEffect, useState } from "react";

const InfiniteScroll = () => {
  const [list, setList] = useState([]);
  const [page, setPage] = useState(0);

  useEffect(() => {
    const fetchImages = async () => {
      const response = await fetch(
        `https://picsum.photos/v2/list?page=${page}&limit=3`
      );

      const data = await response.json();
      setList((prevdata) => [...prevdata, ...data]);
    };

    fetchImages();
  }, [page]); //Runs again only when the "page" changes

  //The 2nd useEffect runs after the rendering caused by 1st one
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setPage((prev) => prev + 1);
        }
      },
      { threshold: 0.5 }
    );

    const lastimage = document.querySelector(".image:last-child");

    if (!lastimage) {
      console.log("First Render Only");
      return;
    }

    observer.observe(lastimage);

    return () => {
      observer.disconnect();
    };
  }, [list]); //Runs again only when the "list" is updated

  return (
    <div>
      {list.map((l) => (
        <img className="image" src={l.download_url} />
      ))}
    </div>
  );
};

export default InfiniteScroll;
