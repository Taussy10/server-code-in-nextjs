
// loading.tsx is special file that allows you to create suspense page

// but why does SideNav didn't hide ? cause it is in a layout,
//  and layouts are not replaced by loading.tsx
// why ? It's a feature of NextJS.
//  whatever you write in layout it won't get replace

const Loading = () => {
  return (
    <div>
        <p className=" text-black textbold">Loading...</p>
        </div>
  )
}

export default Loading