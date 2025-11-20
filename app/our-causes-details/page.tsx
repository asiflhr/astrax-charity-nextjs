import Layout from "@/components/layout/Layout";
import PageHeader from "@/components/sections/PageHeader";
import Section1 from "@/components/sections/our-causes-details/Section1";
import Section6 from "@/components/sections/home/Section6";
import Section7 from "@/components/sections/home/Section7";
import Section2 from "@/components/sections/our-causes-details/Section2";
export default function Home() {
    return (
        <>
            <Layout>
                <PageHeader title="Causes Details" current_page="Causes Details" />
                <Section1 />
                <Section2 />
                <Section6 />
                <Section7 />
            </Layout>
        </>
    );
}
