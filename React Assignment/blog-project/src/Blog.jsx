
import './Blog.css';
import blogImage from './assets/images (2).jpeg';

function Blog() {

    const title = "10 Tips for Effective Time Management";
    const author = "John Doe";

    const description = "In today's fast-paced world, effective time management is crucial for success. Learn 10 tips to improve your time management skills and boost productivity.";

    return (
        <div className="blog-container">

            <h2 className="blog-title">{title}</h2>

            <p className="blog-author">Author: {author}</p>

            <img
                src={blogImage}
                alt="Blog Thumbnail"
                className="blog-image"
            />

            <p className="blog-description">{description}</p>

        </div>
    );
}

export default Blog;