import { useMemo, type RefObject } from 'react'
import { createNebulae } from '../../scene/clouds'
import { Cloud } from './Cloud'

interface NebulaeProps {
  timeRef: RefObject<number>
  reducedMotion: boolean
}

export function Nebulae(props: NebulaeProps) {
  const nebulae = useMemo(() => createNebulae(), [])

  return (
    <>
      {nebulae.map((spec, index) => (
        <Cloud key={index} spec={spec} phase="nebula" {...props} />
      ))}
    </>
  )
}
