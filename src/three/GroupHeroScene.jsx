import CompanyEcosystem from './CompanyEcosystem.jsx'
import { Studio } from './Studio.jsx'

export const camera = { position: [0, 6.1, 12.6], fov: 31, target: [0, 0.3, 0.15] }
export default function GroupHeroScene(props) {
  return <Studio shadow={6}><CompanyEcosystem {...props} /></Studio>
}
