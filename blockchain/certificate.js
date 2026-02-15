'use strict';

const { Contract } = require('fabric-contract-api');

class CertificateContract extends Contract {
    async issueCertificate(ctx, studentId, hash, ipfsCid) {
        const cert = { studentId, hash, ipfsCid, status: "valid" };
        await ctx.stub.putState(hash, Buffer.from(JSON.stringify(cert)));
        return JSON.stringify(cert);
    }

    async verifyCertificate(ctx, hash) {
        const certBytes = await ctx.stub.getState(hash);
        if (!certBytes || certBytes.length === 0) {
            throw new Error(`Certificate not found`);
        }
        return certBytes.toString();
    }
}

module.exports = CertificateContract;
