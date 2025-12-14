import {Component} from 'react';

import BlogItem from '../BlogItem'
import { ThreeDots } from "react-loader-spinner";

import './index.css'




class BlogList extends Component{
  state={blogsData:[],isLoading:true}

  componentDidMount(){
    this.getBlogsData()
  }

  getBlogsData=async()=>{
    const response=await fetch("https://apis.ccbp.in/blogs")
    const data=await response.json()
    const updatedData=data.map(eachItem=>({
        id:eachItem.id,
        title:eachItem.title,
        imageUrl:eachItem.image_url,
        avatarUrl:eachItem.avatar_url,
        topic:eachItem.topic,
        author:eachItem.author

    }))

    this.setState({blogsData:updatedData,isLoading:false})

  }

  render(){
    const {blogsData,isLoading}=this.state
    return(
      <div className="blog-list-container">
        <div>
          {isLoading?
          (<ThreeDots height="80" width="80" color="blue" ariaLabel="loading-indicator"/>):(blogsData.map(item=>(
          <BlogItem blogData={item} key={item.id}/>
        )
        ))
        }
        </div>
       
      </div>

    )
  }

}

export default BlogList