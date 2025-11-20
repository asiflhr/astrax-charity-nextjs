import Layout from "@/components/layout/Layout";
import PageHeader from "@/components/sections/PageHeader";
import Section1 from "@/components/sections/become-a-volunteer/Section1";
import Section7 from "@/components/sections/home/Section7";
export default function Home() {
    return (
        <>
            <Layout>
                <PageHeader title="Become A Volunteer" current_page="Become A Volunteer" />
                <Section1 />
                <Section7 />
            </Layout>
        </>
    );
}
