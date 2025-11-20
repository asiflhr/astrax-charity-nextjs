import Layout from "@/components/layout/Layout";
import Section2H from "@/components/sections/home/Section2";
import Section3 from "@/components/sections/home/Section3";
import Section2 from "@/components/sections/about/Section2";
import Section1 from "@/components/sections/about/Section1";
import Section7 from "@/components/sections/home/Section7";
import PageHeader from "@/components/sections/PageHeader";
export default function Home() {
    return (
        <>
            <Layout>
                <PageHeader title="About Us" current_page="About Us" />
                <Section2H />
                <Section3 />
                <Section1 />
                <Section2 />
                <Section7 />
            </Layout>
        </>
    );
}
