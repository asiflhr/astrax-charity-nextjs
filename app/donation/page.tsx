import Pagination from "@/components/elements/Pagination";
import Layout from "@/components/layout/Layout";
import PageHeader from "@/components/sections/PageHeader";
import Section1 from "@/components/sections/donation/Section1";
import Section6 from "@/components/sections/home/Section6";
import Section7 from "@/components/sections/home/Section7";
export default function Home() {
    return (
        <>
            <Layout>
                <PageHeader title="Donation" current_page="Donation" />
                <Section1 />
                <Pagination />
                <Section6 />
                <Section7 />
            </Layout>
        </>
    );
}
