interface link{
    title: string,
    href: string
}
interface logo{
    logo: link
}
interface links{
    links: link[]
}
interface NavData {
    logo: link
    links: link[]
}
export type{
    logo,
    NavData,
    links,
    link
}