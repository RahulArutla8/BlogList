import './index.css'
import BlogItem from '../BlogItem'

const BlogList = props => {
  const {blogsList} = props
  return (
    <div className="blogsList-container">
      <ul>
        {blogsList.map(eachBlog => (
          <BlogItem key={eachBlog.id} eachBlogDetails={eachBlog} />
        ))}
      </ul>
    </div>
  )
}

export default BlogList
