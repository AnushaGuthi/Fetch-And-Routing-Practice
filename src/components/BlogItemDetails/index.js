import {Component} from 'react';

import './index.css';

const blogsData = [
  {
    id: 1,
    title: 'Blog 1',
    imageUrl: 'https://assets.ccbp.in/frontend/react-js/placeholder-1-img.png',
    avatarUrl: 'https://assets.ccbp.in/frontend/react-js/avatar-img.png',
    author: 'Author Name',
    topic: 'React.js',
  },
  {
    id: 2,
    title: 'Blog 2',
    imageUrl: 'https://assets.ccbp.in/frontend/react-js/placeholder-2-img.png',
    avatarUrl: 'https://assets.ccbp.in/frontend/react-js/avatar-img.png',
    author: 'Author Name',
    topic: 'React.js',

  },
]

class BlogItemDetails extends Component{

     state={blogsData:[]}

    componentDidMount(){
        this.getBlogItemDEtails()
    }

    getBlogItemDEtails=async ()=>{
        const {match}=this.props
        const {params}=match
        const {id}=params
        const response=await fetch(`https://apis.ccbp.in/blogs/${id}`)
        const data=await response.json()
        const updatedData={
            id:data.id,
            title:data.title,
            imageUrl:data.image_url,
            avatarUrl:data.avatar_url,
            topic:data.topic,
            author:data.author
        }
        this.setState({blogsData:updatedData})

    }


    render(){
        const {blogsData}=this.state
        const {imageUrl,id,topic,title,avatarUrl,author}=blogsData
        return(
             <div className='item-container'>
      <img src={imageUrl} alt={`items${id}`} className="item-image"/>
      <div className="item-info">
        <p className="item-topic">{topic}</p>
        <p className="item-title">{title}</p>
        <div className="author-info">
          <img src={avatarUrl} alt={`avatar${id}`} className="avatar"/>
          <p className="author-name">{author}</p>
        </div>
         
      </div>

    </div>

        )

    }
}

export default BlogItemDetails