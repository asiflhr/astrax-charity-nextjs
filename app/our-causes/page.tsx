import Layout from "@/components/layout/Layout";
import PageHeader from "@/components/sections/PageHeader";
import Section1 from "@/components/sections/our-causes/Section1";
import Pagination from "@/components/elements/Pagination";
import Section6 from "@/components/sections/home/Section6";
import Section7 from "@/components/sections/home/Section7";
export default function Home() {
    return (
        <>
            <Layout>
                <PageHeader title="Our Causes" current_page="Our Causes" />
                <Section1 />
                <Pagination />
                <Section6 />
                <Section7 />
            </Layout>
        </>
    );
}
