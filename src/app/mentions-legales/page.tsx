import { Metadata } from "next";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Mentions légales",
};

export default function MentionsLegales() {
  return (
    <>
      <PageHero
        title="Mentions légales"
        image="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80"
        breadcrumb={[
          { label: "Accueil", href: "/" },
          { label: "Mentions légales" },
        ]}
      />

      <section className="py-20">
        <div className="max-w-3xl mx-auto px-4 lg:px-6">
          <div className="prose prose-gray max-w-none space-y-8">
            <div>
              <h2 className="font-heading font-bold text-2xl text-dark mb-4">
                1. Informations légales
              </h2>
              <p className="text-gray-500 leading-relaxed">
                Le site www.gam-sarl.cg est édité par <strong>GAM SARL</strong>,
                société à responsabilité limitée unipersonnelle au capital de [montant] FCFA,
                immatriculée au Registre du Commerce et du Crédit Mobilier de Kinshasa sous
                le numéro [numéro RCCM].
              </p>
              <ul className="text-gray-500 mt-4 space-y-2">
                <li><strong>Siège social :</strong> Kinshasa, République Démocratique du Congo</li>
                <li><strong>Téléphone :</strong> +243 06 XXX XX XX</li>
                <li><strong>Email :</strong> contact@gam-sarl.cg</li>
                <li><strong>Directeur de la publication :</strong> [Nom du directeur]</li>
              </ul>
            </div>

            <div>
              <h2 className="font-heading font-bold text-2xl text-dark mb-4">
                2. Hébergement
              </h2>
              <p className="text-gray-500 leading-relaxed">
                Ce site est hébergé par [Nom de l&apos;hébergeur], [adresse de l&apos;hébergeur],
                [téléphone de l&apos;hébergeur].
              </p>
            </div>

            <div>
              <h2 className="font-heading font-bold text-2xl text-dark mb-4">
                3. Propriété intellectuelle
              </h2>
              <p className="text-gray-500 leading-relaxed">
                L&apos;ensemble du contenu de ce site (textes, images, vidéos, logos, graphismes,
                icônes) est la propriété exclusive de GAM SARL ou de ses partenaires et est
                protégé par les lois relatives à la propriété intellectuelle. Toute reproduction,
                représentation, modification, publication ou adaptation de tout ou partie du
                contenu du site, par quelque moyen que ce soit, est interdite sans
                l&apos;autorisation préalable écrite de GAM SARL.
              </p>
            </div>

            <div>
              <h2 className="font-heading font-bold text-2xl text-dark mb-4">
                4. Protection des données personnelles
              </h2>
              <p className="text-gray-500 leading-relaxed">
                Les informations recueillies via les formulaires de contact sont destinées
                exclusivement à GAM SARL pour le traitement de votre demande. Conformément à
                la loi, vous disposez d&apos;un droit d&apos;accès, de rectification et de
                suppression des données vous concernant. Pour exercer ce droit, veuillez nous
                contacter à l&apos;adresse : contact@gam-sarl.cg.
              </p>
            </div>

            <div>
              <h2 className="font-heading font-bold text-2xl text-dark mb-4">
                5. Limitation de responsabilité
              </h2>
              <p className="text-gray-500 leading-relaxed">
                GAM SARL s&apos;efforce d&apos;assurer l&apos;exactitude des informations
                diffusées sur ce site. Toutefois, elle ne peut garantir l&apos;exactitude, la
                complétude et l&apos;actualité des informations. GAM SARL décline toute
                responsabilité pour les éventuelles erreurs ou omissions.
              </p>
            </div>

            <div>
              <h2 className="font-heading font-bold text-2xl text-dark mb-4">
                6. Droit applicable
              </h2>
              <p className="text-gray-500 leading-relaxed">
                Les présentes mentions légales sont régies par le droit congolais. En cas de
                litige, les tribunaux de Kinshasa seront seuls compétents.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
