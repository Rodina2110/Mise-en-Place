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
interface footerData{
    logo:link
    text: string
    links: link[]
}
interface NavData {
    logo: link
    links: link[]
}
// interface footerLinks{
//     privacy: link
//     contact:link
//     newsletter: link
// }
export type{
    // footerLinks,

    footerData,
    logo,
    NavData,
    links,
    link
}

