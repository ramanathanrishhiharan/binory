const G = 'https://cdn.magicpatterns.com/patterns/generated-images/'
const WORK_BASE = 'https://cdn.magicpatterns.com/patterns/generated-images/'

export const IMG = {
  footerHill: G + 'c9d7bad9-3b7c-41a7-948f-f54915caeb80.jpg',
  stepDiscovery: G + '2c6ba4e1-f3b9-48e2-be19-fce3ca6d7c80.jpg',
  stepWireframe: G + 'ddf81369-0c08-4b98-a416-236b29f7f315.jpg',
  stepVisual: G + '31bfef38-dfdd-4f9f-a90b-8166ee40b8a5.jpg',
  stepDev: G + '9a092b9a-7098-4bb8-b85a-a626ad940d93.jpg',
  ceramics: G + 'a23a5219-6f83-409a-96ac-c762ff3ff9e1.jpg',
  cafe: G + 'b150803f-023d-4280-b51b-136b4c0aef07.jpg',
  villa: G + '15449709-90c5-41b1-a5c0-74c2496826e0.jpg',
  portrait: G + '709f41eb-8096-4b35-b870-f129b0f87919.jpg',
  sneaker: G + '5b81ada7-45f6-4b8c-a446-749e247650bf.jpg',
  food: G + '01fe18f3-e599-4d15-ac97-2a3b6accab93.jpg',
  cloud: G + '1ca76283-299a-4108-bedd-305f59ba8cb1.jpg',
  cursor: G + '12222a6f-b810-4002-974d-cadb4a3388fa.jpg',
  plane: G + '539734d8-083a-4c39-a8b4-6dd2b264a621.jpg',
  sky: G + 'f4a0e723-5fcc-44a3-b15b-ed6754f4320a.jpg',
  
  
}
export const WORK_IMG = {
  villa: WORK_BASE + 'aee0fd02-afa5-4fbe-a2e2-50b99daac6be.jpg',
  ceramics: WORK_BASE + 'a31f85f2-0fb0-4279-aeaa-9afd56dc0fa3.jpg',
  portrait: WORK_BASE + 'ca07983e-c18e-4fd9-bfa1-4a415e670b06.jpg',
  cafe: WORK_BASE + 'cc71ff43-8ff8-44f0-9ad7-efa18d685ae6.jpg',
}
export type SiteKind = 'ceramics' | 'cafe' | 'villa' | 'founder' | 'sneaker' | 'food'



export const SITE_ORDER_A: SiteKind[] = ['villa', 'ceramics', 'founder']
export const SITE_ORDER_B: SiteKind[] = ['sneaker', 'cafe', 'food']
