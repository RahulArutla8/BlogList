import './index.css'

const BlogItem = props => {
  const {eachBlogDetails} = props
  const {title, description, publishedDate} = eachBlogDetails
  return (
    <div className="blog-item">
      <div className="title-date-container">
        <h1>{title}</h1>
        <p className="text">{publishedDate}</p>
      </div>
      <p className="text">{description}</p>
    </div>
  )
}

export default BlogItem
