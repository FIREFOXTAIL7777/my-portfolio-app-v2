import { Skeleton } from '../../components/Skeleton.jsx';
import axios from 'axios';
import { useEffect, useState } from 'react';

export const Blogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const FetchBlogs = async () => {
      try {
        const responce = await axios.get(
          'https://jsonplaceholder.typicode.com/posts',
        );

        setBlogs(responce.data);
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    FetchBlogs();
  }, []);

  return (
    <>
      <title>Blogs</title>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-5 items-stretch justify-center justify-items-center pt-20 px-20">
        {isLoading ?
          <>
            <Skeleton className={'w-full h-50 mb-5'} />
            <Skeleton className={'w-full h-50 mb-5'} />
            <Skeleton className={'w-full h-50 mb-5'} />
            <Skeleton className={'w-full h-50 mb-5'} />
            <Skeleton className={'w-full h-50 mb-5'} />
            <Skeleton className={'w-full h-50 mb-5'} />
          </>
        : blogs.slice(0, 6).map((blog) => {
            return (
              <div key={blog.id} className="card card-border bg-base-100 mb-5">
                <div className="card-body">
                  <h2 className="card-title">{blog.title}</h2>
                  <p>{blog.body}</p>
                  <div className="card-actions justify-end">
                    <button className="btn btn-primary">More Details</button>
                  </div>
                </div>
              </div>
            );
          })
        }
      </div>
    </>
  );
};
