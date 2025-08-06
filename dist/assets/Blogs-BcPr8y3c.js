import{r as t,k as e,L as u}from"./index-BoGx4_YI.js";const j=()=>{const[l,m]=t.useState([]),[o,i]=t.useState(!0),[r,n]=t.useState(null),[c,d]=t.useState(""),g=(s,a="success")=>{d(s),setTimeout(()=>d(""),3e3)};t.useEffect(()=>{x()},[]);const x=async()=>{console.log("[Blogs] Fetching blogs from API");try{i(!0),n(null);const s=await fetch("https://openbacken-production.up.railway.app/api/v1/blogs");if(console.log("[Blogs] API response status:",s.status),!s.ok)throw new Error(`API returned status: ${s.status}`);const a=await s.json();if(console.log("[Blogs] API response data:",a),!a.success)throw new Error(a.message||"Failed to fetch blogs");console.log("[Blogs] Successfully loaded",a.data.length,"blogs"),m(a.data)}catch(s){console.error("[Blogs] Error fetching blogs:",s.message),n(s.message),g("Failed to load blogs","error")}finally{i(!1)}};return o?e.jsx("div",{className:"min-h-screen bg-gray-50 py-12",children:e.jsx("div",{className:"container mx-auto px-4",children:e.jsxs("div",{className:"animate-pulse space-y-8",children:[e.jsx("div",{className:"h-12 bg-gray-200 rounded w-1/3 mx-auto"}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8",children:[1,2,3,4,5,6].map(s=>e.jsxs("div",{className:"bg-white rounded-xl overflow-hidden shadow-lg",children:[e.jsx("div",{className:"h-48 bg-gray-200"}),e.jsxs("div",{className:"p-6 space-y-4",children:[e.jsx("div",{className:"h-6 bg-gray-200 rounded w-3/4"}),e.jsx("div",{className:"h-4 bg-gray-200 rounded w-full"}),e.jsx("div",{className:"h-4 bg-gray-200 rounded w-2/3"})]})]},s))})]})})}):r?e.jsx("div",{className:"min-h-screen bg-gray-50 py-12",children:e.jsx("div",{className:"container mx-auto px-4 text-center",children:e.jsxs("div",{className:"bg-red-50 border border-red-200 rounded-lg p-8 max-w-2xl mx-auto",children:[e.jsx("div",{className:"text-red-500 mb-4",children:e.jsx("svg",{className:"w-16 h-16 mx-auto",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"})})}),e.jsx("h2",{className:"text-2xl font-bold text-red-600 mb-4",children:"Error Loading Blogs"}),e.jsx("p",{className:"text-gray-600 mb-4",children:r}),e.jsx("button",{onClick:x,className:"px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors font-medium",children:"Try Again"})]})})}):e.jsxs(e.Fragment,{children:[c&&e.jsx("div",{className:"fixed top-4 right-4 z-50 bg-red-500 text-white px-6 py-3 rounded-lg shadow-lg animate-fade-in",children:c}),e.jsx("div",{className:"min-h-screen bg-gray-50 py-12",children:e.jsxs("div",{className:"container mx-auto px-4",children:[e.jsxs("div",{className:"text-center mb-12",children:[e.jsx("h1",{className:"text-4xl md:text-5xl font-bold text-gray-800 mb-4",children:"Our Blog"}),e.jsx("p",{className:"text-lg text-gray-600 max-w-2xl mx-auto",children:"Discover travel stories, tips, and guides from our adventure experts"})]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8",children:l.map(s=>e.jsx("div",{className:"bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1",children:e.jsxs(u,{to:`/blogs/${s.slug}`,onClick:()=>console.log("[Blogs] Navigating to blog with slug:",s.slug),className:"block",children:[e.jsxs("div",{className:"relative h-48",children:[e.jsx("img",{src:s.coverImage||"/placeholder.svg?height=200&width=400&text=Blog+Image",alt:s.title,className:"w-full h-full object-cover",onError:a=>{a.target.src="/placeholder.svg?height=200&width=400&text=Blog+Image"}}),e.jsx("div",{className:"absolute inset-0 bg-black bg-opacity-20"})]}),e.jsxs("div",{className:"p-6",children:[e.jsx("div",{className:"flex items-center space-x-2 mb-4",children:(s.tags||[]).slice(0,3).map((a,h)=>e.jsx("span",{className:"px-3 py-1 bg-orange-100 text-orange-700 text-sm rounded-full font-medium",children:a},h))}),e.jsx("h2",{className:"text-xl font-bold text-gray-800 mb-2 line-clamp-2 hover:text-orange-600 transition-colors",children:s.title}),e.jsx("p",{className:"text-gray-600 mb-4 line-clamp-3",children:s.excerpt||"Read more about this interesting topic..."}),e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("div",{className:"flex items-center",children:e.jsxs("span",{className:"text-sm text-gray-500",children:["By ",s.author||"Unknown Author"]})}),e.jsx("span",{className:"text-sm text-gray-500",children:s.publishedAt?new Date(s.publishedAt).toLocaleDateString():""})]})]})]})},s._id))}),l.length===0&&!o&&!r&&e.jsxs("div",{className:"text-center py-12",children:[e.jsx("div",{className:"text-gray-400 mb-4",children:e.jsx("svg",{className:"w-16 h-16 mx-auto",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.291-1.1-5.5-2.709"})})}),e.jsx("h3",{className:"text-xl font-semibold text-gray-800 mb-2",children:"No Blogs Found"}),e.jsx("p",{className:"text-gray-600",children:"Check back soon for new content!"})]})]})}),e.jsx("style",{jsx:!0,children:`
        .animate-fade-in {
          animation: fadeIn 0.3s ease-in-out;
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `})]})};export{j as default};
