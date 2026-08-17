export const registrationSuccessTemplate = ({ teamName, teamMembers }) => {
  const membersHtml = teamMembers
    .map(
      (member, index) => `
        <tr>
          <td style="
            padding: 10px 14px;
            border-bottom: 1px solid #e5e7eb;
            color: #374151;
            font-size: 14px;
          ">
            ${index + 1}
          </td>
          <td style="
            padding: 10px 14px;
            border-bottom: 1px solid #e5e7eb;
            color: #374151;
            font-size: 14px;
          ">
            ${member.name}
          </td>
        </tr>
      `,
    )
    .join("");

  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Registration Successful</title>
      </head>

      <body style="
        margin: 0;
        padding: 0;
        background-color: #f4f4f5;
        font-family: Arial, Helvetica, sans-serif;
      ">

        <table
          width="100%"
          cellpadding="0"
          cellspacing="0"
          border="0"
          style="background-color: #f4f4f5; padding: 40px 15px;"
        >
          <tr>
            <td align="center">

              <table
                width="600"
                cellpadding="0"
                cellspacing="0"
                border="0"
                style="
                  max-width: 600px;
                  width: 100%;
                  background-color: #ffffff;
                  border-radius: 12px;
                  overflow: hidden;
                "
              >

                <!-- Header -->
                <tr>
                  <td style="
                    background-color: #111827;
                    padding: 30px 25px;
                    text-align: center;
                  ">
                    <h1 style="
                      margin: 0;
                      color: #ffffff;
                      font-size: 28px;
                    ">
                      CONNECTX
                    </h1>

                    <p style="
                      margin: 8px 0 0;
                      color: #a78bfa;
                      font-size: 14px;
                      letter-spacing: 1px;
                    ">
                      HACKATHON 2026
                    </p>
                  </td>
                </tr>

                <!-- Success -->
                <tr>
                  <td style="padding: 40px 35px 20px;">

                    <h2 style="
                      margin: 0 0 12px;
                      color: #111827;
                      font-size: 24px;
                    ">
                      Registration Successful 🎉
                    </h2>

                    <p style="
                      margin: 0;
                      color: #4b5563;
                      font-size: 15px;
                      line-height: 1.7;
                    ">
                      Thank you for registering for ConnectX Hackathon 2026.
                      Your team has been successfully registered.
                    </p>

                  </td>
                </tr>

                <!-- Team Information -->
                <tr>
                  <td style="padding: 10px 35px 25px;">

                    <table
                      width="100%"
                      cellpadding="0"
                      cellspacing="0"
                      border="0"
                      style="
                        background-color: #f9fafb;
                        border-radius: 8px;
                      "
                    >
                      <tr>
                        <td style="padding: 20px;">

                          <p style="
                            margin: 0 0 6px;
                            color: #6b7280;
                            font-size: 12px;
                            text-transform: uppercase;
                            letter-spacing: 0.5px;
                          ">
                            Team Name
                          </p>

                          <p style="
                            margin: 0;
                            color: #111827;
                            font-size: 18px;
                            font-weight: bold;
                          ">
                            ${teamName}
                          </p>

                        </td>
                      </tr>
                    </table>

                  </td>
                </tr>

                <!-- Members -->
                <tr>
                  <td style="padding: 0 35px 30px;">

                    <h3 style="
                      margin: 0 0 12px;
                      color: #111827;
                      font-size: 17px;
                    ">
                      Team Members
                    </h3>

                    <table
                      width="100%"
                      cellpadding="0"
                      cellspacing="0"
                      border="0"
                      style="
                        border: 1px solid #e5e7eb;
                        border-radius: 8px;
                      "
                    >
                      <tr>
                        <th align="left" style="
                          padding: 10px 14px;
                          background-color: #f9fafb;
                          color: #6b7280;
                          font-size: 12px;
                        ">
                          #
                        </th>

                        <th align="left" style="
                          padding: 10px 14px;
                          background-color: #f9fafb;
                          color: #6b7280;
                          font-size: 12px;
                        ">
                          NAME
                        </th>
                      </tr>

                      ${membersHtml}

                    </table>

                  </td>
                </tr>

                <!-- Next Steps -->
                <tr>
                  <td style="padding: 0 35px 30px;">

                    <h3 style="
                      margin: 0 0 10px;
                      color: #111827;
                      font-size: 17px;
                    ">
                      What's Next?
                    </h3>

                    <p style="
                      margin: 0;
                      color: #4b5563;
                      font-size: 14px;
                      line-height: 1.7;
                    ">
                      Keep this email for your records. Further information
                      about the hackathon schedule, rules, and project
                      submission will be shared with you soon.
                    </p>

                  </td>
                </tr>

                <!-- CTA -->
                <tr>
                  <td align="center" style="padding: 0 35px 35px;">

                    <a
                      href="#"
                      style="
                        display: inline-block;
                        padding: 13px 25px;
                        background-color: #7c3aed;
                        color: #ffffff;
                        text-decoration: none;
                        border-radius: 7px;
                        font-size: 14px;
                        font-weight: bold;
                      "
                    >
                      Visit Hackathon Website
                    </a>

                  </td>
                </tr>

                <!-- Footer -->
                <tr>
                  <td style="
                    background-color: #111827;
                    padding: 25px;
                    text-align: center;
                  ">

                    <p style="
                      margin: 0 0 8px;
                      color: #ffffff;
                      font-size: 14px;
                      font-weight: bold;
                    ">
                      CONNECTX HACKATHON 2026
                    </p>

                    <p style="
                      margin: 0;
                      color: #9ca3af;
                      font-size: 12px;
                      line-height: 1.6;
                    ">
                      Build. Create. Innovate.
                    </p>

                    <p style="
                      margin: 12px 0 0;
                      color: #6b7280;
                      font-size: 11px;
                    ">
                      This is an automated email. Please do not reply.
                    </p>

                  </td>
                </tr>

              </table>

            </td>
          </tr>
        </table>

      </body>
    </html>
  `;
};
