import PageHeader from '../components/PageHeader'
import './Blog.css'

const posts = [
  {
    id: 1,
    title: '5 Signs Your Dog Needs More Exercise',
    excerpt: 'Restless nights and chewed shoes can mean your dog has energy to burn. Here is how to tell and what to do.',
    date: 'Dec 18, 2026',
    tag: 'Dogs',
    image: '/images/dogs-running.jpg',
  },
  {
    id: 2,
    title: 'Why Cats Love Scratching Posts',
    excerpt: 'Scratching keeps claws healthy and helps cats feel at home. Learn how to pick the right post.',
    date: 'Dec 12, 2026',
    tag: 'Cats',
    image: '/images/cat-green.jpg',
  },
  {
    id: 3,
    title: 'Keeping Your Pet Warm This Winter',
    excerpt: 'Sweaters, cosy beds and the right food can keep small and short-haired pets comfortable all season.',
    date: 'Dec 5, 2026',
    tag: 'Care',
    image: '/images/pug.jpg',
  },
  {
    id: 4,
    title: 'Choosing the Right Food for Your Puppy',
    excerpt: 'Puppies grow fast. A quick guide to the nutrients they need in their first year.',
    date: 'Nov 28, 2026',
    tag: 'Dogs',
    image: '/images/beagle.jpg',
  },
  {
    id: 5,
    title: 'How to Read Your Cat’s Body Language',
    excerpt: 'Ears, tail and eyes tell you a lot. Understand what your cat is saying without a single meow.',
    date: 'Nov 20, 2026',
    tag: 'Cats',
    image: '/images/cat-tabby.jpg',
  },
  {
    id: 6,
    title: 'A Simple Grooming Routine for Long-Haired Dogs',
    excerpt: 'Five minutes a day keeps tangles away. Our step-by-step routine with the right brushes.',
    date: 'Nov 14, 2026',
    tag: 'Care',
    image: '/images/dog-hero.jpg',
  },
]

function Blog() {
  return (
    <>
      <PageHeader title="Blog" subtitle="Tips, guides and stories for happy, healthy pets." />

      <section className="blog">
        <div className="post-grid">
          {posts.map((post) => (
            <article key={post.id} className="post">
              <div className="post-photo">
                <img src={post.image} alt="" loading="lazy" />
              </div>
              <div className="post-body">
                <p className="post-meta">
                  <span className="post-tag">{post.tag}</span>
                  {post.date}
                </p>
                <h3>{post.title}</h3>
                <p className="post-excerpt">{post.excerpt}</p>
                <a href="#" className="read-more">Read more →</a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}

export default Blog
