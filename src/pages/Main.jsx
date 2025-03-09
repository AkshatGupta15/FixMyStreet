import Faq from "@/components/custom/faqs"
import Feature from "@/components/custom/feature"
import { FooterWithLogo } from "@/components/custom/footer"
import { Team } from "@/components/custom/teams"

export function Main(){
    return(
        <>
        <Team/>
        <Faq/>
        <FooterWithLogo/>
        </>
    )
}