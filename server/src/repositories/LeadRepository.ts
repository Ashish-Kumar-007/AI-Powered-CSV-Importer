import prisma from '../utils/prisma';

export class LeadRepository {
  async saveParsedLead(record: any) {
    // 1. Upsert Company if provided
    let companyId = null;
    if (record.company) {
      const company = await prisma.company.upsert({
        where: { name: record.company },
        update: {},
        create: { name: record.company },
      });
      companyId = company.id;
    }

    // 2. Prepare Data for Lead
    const leadData: any = {
      name: record.name || null,
      email: record.email || null,
      countryCode: record.country_code || null,
      mobileWithoutCountryCode: record.mobile_without_country_code || null,
      leadOwner: record.lead_owner || null,
      crmStatus: record.crm_status || null,
      crmNote: record.crm_note || null,
      dataSource: record.data_source || null,
      possessionTime: record.possession_time || null,
      description: record.description || null,
      companyId: companyId,
    };

    if (record.created_at) {
      const parsedDate = new Date(record.created_at);
      if (!isNaN(parsedDate.getTime())) {
        leadData.createdAt = parsedDate;
      }
    }

    // 3. Insert Lead
    const newLead = await prisma.lead.create({
      data: leadData,
    });

    // 4. Create Address if needed
    if (record.city || record.state || record.country) {
      await prisma.address.create({
        data: {
          city: record.city || null,
          state: record.state || null,
          country: record.country || null,
          leadId: newLead.id,
        },
      });
    }

    // 5. Handle Tags (Many-to-Many via LeadTagMapping)
    if (record.tags && Array.isArray(record.tags)) {
      for (const tagName of record.tags) {
        const tagStr = String(tagName).trim();
        if (!tagStr) continue;

        // Upsert Tag
        const tag = await prisma.tag.upsert({
          where: { name: tagStr },
          update: {},
          create: { name: tagStr },
        });

        // Create Mapping
        await prisma.leadTagMapping.create({
          data: {
            leadId: newLead.id,
            tagId: tag.id,
          },
        });
      }
    }

    return newLead;
  }
}
