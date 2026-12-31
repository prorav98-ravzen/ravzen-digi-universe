'use client'

/** Reads the visitor's current year in the browser so static builds never freeze the footer year. */
export default function CurrentYear() {
  return <>{new Date().getFullYear()}</>
}
