
# Module for defining data models related to content agents.
# Classes:
#     blogPost: Represents a single blog post with a title and summary.
#     blogList: Represents a collection of blog posts.
#     XPost: Represents a single post on X with content.
#     XPostList: Represents a collection of posts on X.
#     FacebookPost: Represents a single Facebook post with content.
#     FacebookPostList: Represents a collection of Facebook posts.

# The `blogPost` class is used to encapsulate the details of an individual blog post, 
# including its title and a brief summary. The `blogList` class is designed to hold 
# a list of `blogPost` instances, providing a structure for managing multiple blog posts together.
from enum import Enum
from typing import Optional
from pydantic import BaseModel


class blogPost(BaseModel):
    title: str
    summary: str
    media_url: Optional[list[str]]

class blogList(BaseModel):
    """
     A class representing a list of blog posts. 
    """
    blog_posts: list[blogPost]

# The `XPost` class is used to encapsulate the details of an individual X post, 
# including content, emojis and hashtags. The `XList` class is designed to hold 
# a list of `XPost` instances, providing a structure for managing multiple X posts together.
class XPost(BaseModel):
    content: str
    media_url: Optional[list[str]]

class XPostList(BaseModel):
    """
     A class representing a list of X posts. 
    """
    x_posts: list[XPost]

# The `FacebookPost` class is used to encapsulate the details of an individual facebook post, 
# including content, emojis and hashtags. The `FacebookPostList` class is designed to hold 
# a list of `FacebookPost` instances, providing a structure for managing multiple Facebook posts together.
class FacebookPost(BaseModel):
    content: str
    media_url: Optional[list[str]]

class FacebookPostList(BaseModel):
    """
     A class representing a list of facebook posts. 
    """
    facebook_posts: list[FacebookPost]

# The `InstagramPost` class is used to encapsulate the details of an individual Instagram post, 
# including content, emojis and hashtags. The `InstagramPostList` class is designed to hold 
# a list of `InstagramPost` instances, providing a structure for managing multiple Instagram posts together.
class InstagramPost(BaseModel):
    account_name: str
    location_tag: Optional[str]
    account_tags: Optional[list[str]]
    caption: str
    hashtags: Optional[list[str]]

class InstagramPostList(BaseModel):
    instagram_posts: list[InstagramPost]

# The `LinkedinPost` class is used to encapsulate the details of an individual linkedin post, 
# including content, emojis and hashtags. The `LinkedinPostList` class is designed to hold 
# a list of `LinkedinPost` instances, providing a structure for managing multiple Linkedin posts together.
class LinkedinPost(BaseModel):
    content: str
    media_url: Optional[list[str]]

class LinkedinPostList(BaseModel):
    """
     A class representing a list of linkedin posts. 
    """
    linkedin_posts: list[LinkedinPost]

class Banner(BaseModel):
    title: str
    message: str

class Notification(BaseModel):
    title: str
    message: str
    url: str


class ContentType(Enum):
    BLOG = "blog"
    Twitter = "twitter"
    FACEBOOK = "facebook"
    LINKEDIN = "linkedin"
    BANNER = "banner"
    NOTIFICATION = "notification"