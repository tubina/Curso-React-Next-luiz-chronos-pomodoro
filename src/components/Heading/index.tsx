import React from 'react'
//import styles from './styles.module.css'

type HeadingProps = {
    children: React.ReactNode; 
}
 
export function Heading({children}: HeadingProps){
    return(
        <div>
            {children}
        </div>
    )
}