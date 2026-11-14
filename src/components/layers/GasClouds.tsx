import { useMemo, type RefObject } from 'react'
import { createGasClouds } from '../../scene/clouds'
import { Cloud } from './Cloud'

interface GasCloudsProps {
  timeRef: RefObject<number>
  reducedMotion: boolean
}

export function GasClouds(props: GasCloudsProps) {
  const clouds = useMemo(() => createGasClouds(), [])

  return (
    <>
      {clouds.map((spec, index) => (
        <Cloud key={index} spec={spec} phase="gas" {...props} />
      ))}
    </>
  )
}
