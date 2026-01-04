export type image = {
  url: string,
  altText:string
}

export type technology = {
  name: string,
  icon: image
}

export type link = {
  text: string,
  url:string,
  title: string
}

export type slide = {
  title?:string,
  icon?: image,
  description?:string,
  technologies?:Array<technology>,
  links?: Array<link>,
  image?:image
}

export type project = {
  id:number,
  title:string,
  icon: image,
  thumbnail: image,
  modalContent: any,
  slides: Array<slide>,
  tags:Array<string>
}