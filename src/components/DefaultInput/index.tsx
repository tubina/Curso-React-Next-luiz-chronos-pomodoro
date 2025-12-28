import styles from './styles.module.css'

// type DefaultProps = {
//     type: 'text' | 'number' | 'search'
// }

type DefaultProps = {
    id: string;
    labelText?: string;
} & React.ComponentProps<'input'>

export function DefaultInput({id, labelText, type, ...rest}: DefaultProps) {
    return (
        <>
            {labelText ? <label htmlFor={id}>{labelText}</label> : '' } 
            <input id={id} type={type} {...rest} className={styles.input} />
        </>
    )
}