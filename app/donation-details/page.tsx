import Layout from "@/components/layout/Layout";
import PageHeader from "@/components/sections/PageHeader";
import Section1 from "@/components/sections/donation-details/Section1";
import Section2 from "@/components/sections/donation-details/Section2";
import Section6 from "@/components/sections/home/Section6";
import Section7 from "@/components/sections/home/Section7";
export default function Home() {
    return (
        <>
            <Layout>
                <PageHeader title="Donation Details" current_page="Donation Details" />
                <Section1 />
                <Section2 />
                <Section6 />
                <Section7 />
            </Layout>
        </>
    );
}
