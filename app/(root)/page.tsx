import StartUpCard from "@/components/StartUpCard";
import SearchForm from "../../components/SearchForm";

export default async function Home({searchParams} : { 
  seachParams: Promise<{query?: string }> 
})
  {

  const query = (await searchParams).query;
  const posts = [{
    _createdaAt: new Date(),
    views: 55,
    author: {_id:1, name : "john"},
    _id: 1,
    description: 'description',
    image: "https://placehold.co/400",
    category: "Robots",
    title: "we Robot",
  }];
  return (
    <>
    <section className="pink_container">
      <h1 className="heading">home</h1>
      <p className="sub-heading !max-w-3xl">Submit ideas, vote pitches!!1</p>
      <SearchForm query={query}/>
    </section>
    <section className="section_container">
      <p className="text-30-semibold">
        {query ? `Search results for "${query}" : ` : 'All Startups'}
      </p>
      <ul className="mt-7 card_grid">
        {posts?.length > 0 ? (
          posts.map((post: StartupCardType, index: number) => 
              <StartUpCard key={post?._id} post={post}/>
          )
        ) : <p className="no-result">No records found.</p>}
      </ul>
    </section>
    </>
  );
}
