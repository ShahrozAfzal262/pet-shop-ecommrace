import Navbar from './Navbar'
import './PageHeader.css'

// Green header used at the top of the Shop and Blog pages
function PageHeader({ title, subtitle }) {
  return (
    <div className="hero-band">
      <div className="frame">
        <Navbar />
        <div className="page-header">
          <h1>{title}</h1>
          {subtitle && <p>{subtitle}</p>}
        </div>
      </div>
    </div>
  )
}

export default PageHeader
