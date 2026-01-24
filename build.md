# What are we gonna build ? 
## A Financial Dashboard

##### That will have following things: 

> A public home page: "/"
> A login page: "/login"
> Dashboard that is protected by auth: "/dashboard"
> Ablity of user to add, edit and delete inovices basically CRUD operations 
> dasbhoard will have database in upcoming chapter 

Public Roue: "/" and "/login"
Protected route by auth: "/dashboard"

#### Gonna learn: 
> Optimizations: How can you optimize images, links nad fonts 
> Data Fetching: Set up Postgres db on vercel  
> Search and pagination : implement search and pagination using URL search params 
> Mutate Data : Mutate data using React Server Actions(RSA) and revalidate the nextJS catche 
> Error Handling : Handle general and 404 not found errors  
> Form Validation and Accessibility : Server side form validation and tips for improving accessiblity  
> Authentication : Add auth using NextAuth and proxy 
> Metadata : Add metadata and prepare your app for social sharing 



<!-- 
> What does Mutate data using RSA means ? :
> Firstly Problem: 
Imagine a page showing posts of users, like counts , user profile 
What if a user comes and like the post then what will happen ? Like count will increase 
So, what really happened ? data changed , 
but what happening on server ? When user liked the post then on server old data disappeared and new data appears.   
this means data on server is changing
btw server controls DB that's why we are saying server here 

In apps we deal with data in two way: 
1. Reading data: Fetching the data and showing the data/showing on UI 
2. Changing data: CRUDing the data

> changing the data is called mutation 

> In NextJS we mutate data using RSA 
Before RSA:
1. User has to click on like bttton 
2. then browser will send request to server(for that have to create API route)
3. then server will send response 
4. then Client will fetches the response 
5. then process it and show on UI that +1 like on a post 

but why to do a lot of work ? instead let the server do all the things , why ? it decreases the loading time and site becomes fast etc.. 
so, NextJS created RSA that enables server to mutate data on server itself.

> Revalidate the nextJS catche means ?

> Firstly understand Cache:
Look in just a page of website we have many functions: 
1. fetches the posts
2. fetches the like of posts
3. fetches the replies of posts
etc etc, you know what I mean... 

Imagine 10K user will come on that site then server will have to fetch posts/like of posts/replies/etc for each user ?
Can do it ,but have to pay more for server , server can become slow(cause too much computing), same data recomputed again(we should always follow
 Do Not Repeat Yourself(DRY) principle in coding)

> You have to understand one thing that nothing is free, server runs on big CPU/GPU and for buying/mainting needs money.
So, what to do ? why to recompute same data again and again ? instead:
> 1. Compute once 
> 2. Store the result somewhere  
> 2. Reuse it next time

Cache means ? Storing the computed data so,that we can use it in later.
Have a question: 

analogy: you store information in your brain so, that you can use that information later = cachiing  

1. What do you mean by computed data: 
> Data result of Fetch response
> Result of rendered stored component; whenver server component renders it gives ouput so, that data 

2. Where does it store in: 
It depends on from where your code executes 
Firstly, In NextJS we have two modes

1. Dev Mode(For Developer): 
Use ? Where we use hot reload, debugging tools 
useCase: for coding/developing 
> command: npm run dev 

2. Production Mode(Testing For Users):
> Use: optimized your code + asset and create ./next folder 
> Usecase: Testing locally before deploying on server
> command: npm run start

2. Deploying(For Real Life Users):
> Use: production code pushes on the vercel
> Usecase: executing the code on cloud
> command: npm build: nextJS do, that's not your tension


1. Dev Mode: In your local PC  
2. Production Mode: Depends on where does your server hosted let's say local PC 
3. Deployed Mode: On Vercel's server     

btw in production whose server 
1. deploy on hosting platform(Vercel)
2. your local PC is server
3. use ngrok so that other can access your site




> Now let's learn Cache in NextJS
> Firstly NextJS is obsesed with performance of website: it wants that user shouldn't have to wait a single milisecond to load/reload a website 

> So, what it does: it caches(stores the data)
when you ?
: Firstly it works only for server component 
> 1. Fetch results: fetch(api/posts)
> 2. Server Component Ouput: 
firstly what does it mean ? A server code executes then gives some response(output)
that response may have: component, some-data and props Data
so, NextJS caches the response that's it. 
so, that if user request same page then why to exute whole page? just give it from memory that you cached asfsfsdfdsf

Does NextJS Cache only works for server component and not client component 
Yeah, it only works for server component ,but why ? cause in every user's device we have to show diff data

then you may say bruh; I've seen browser storing data(password) for later use = caching ?
Actually it's cache but we were talking about spcifically NextJS server-side(cient side caching does't exist) caching,
 Yeah cache has types based on who is storing and where it stored 
On server side (Server): Stores shared data that will be shared among all users for performance of site that will visit on that sit and where does it stored ? vercel, local PC   
On cient side(broweser):  Stores user specfic data(password) for user-work(so that doesn't have to type password again and again) and where does it stored ? In your specific browser  

In short: browser remember who you are and give the data , but server server cache remember what the page looks like then renders it

  -->

  # There are two ways to style in NextJS: 
  > 1.  Tailwind CSS
  > 2.  CSS modules: Basically writing locally scope CSS which means 
  Create a CSS-file(home.module.css) for any page('/home') then write your CSS just like we used to do in html-css-js by .body{ CSS }

  # clsx library to toggle class name 
  > Sometimes you want to show diff color of button based on purchased 
  > use clsx package for that 

  # Optimize Fonts and Images
  <!-- Firstly In NextJS we always talk about optimizing code, fonts, images etc etc ,but what do you mean by optimization ?

 leave what does optimization needs  
  before that why do we need to optimize ?
  Before NextJS: you write code and deploy it but but
  > It loads slowly
  > It uses too much data
  > Website feels laggy
  > Mobile user suffers cause mobile has small CPU so, can't load website

So, we need to do something with code,fonts and images so that it smoothly runs on mobile phones + low end CPUs
Optimization means: devlivering the work, less time and less data(energy);

Analogy: Just like in a shop same items are put in same shelf so, that we can easily find the items = optimization

 So every optimization in Next.js answers one of these questions:

So, if you are "/" page then NextJS will only load "/" page code not whole website code, that for later
this is th reason when we navigate between pages we see refersh only that page not full website

It splits code based on route: Splitting code by routes means that pages become isolated. If a certain page throws an error, the rest of the application will still work.

“If this component doesn’t need clicks, state, or browser APIs…
then run it on the server. and just send HTML code that's it


> Can we send it later? It sends not needed thing later 
> Can we avoid doing same work again?
> Can we make the browser do less effort?
> Can we make the server do less effort?

Image: use Image component that
1. Resize image as per device 
2. Converts to moder formats(WebP and AVIF): less mb of image
3. Loads only when visble 
4. Prevent layout shift as the images load.




Fonts: NextJS uses next/font

It does:
1. Downloads fonts at build time
2. Self-hosts them
3.Injects them smartly

So:
1. Fonts load early
2. No layout shift
3. No extra network calls


Optimize Links: yeah, so that it redirects properly
we use next/link so, that you navigatio to between the pages without seeing a full refersh
only refersh what needed
Next.js automatically prefetches the code for the linked route in the background. By the time the user clicks the link, the code for the destination page will already be loaded in the background, and this is what makes the page transition near-instant!
that's the reason you see url of next page

 
   -->